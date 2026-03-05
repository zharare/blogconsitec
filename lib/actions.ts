'use server';

import { revalidatePath } from 'next/cache';
import { sql } from './db';
import { getBirthdays, getPhotos } from './queries';

export async function createPhoto(formData: FormData) {
  const imageUrl = String(formData.get('imageUrl') || '');
  const description = String(formData.get('description') || '');
  const uploadedBy = Number(formData.get('uploadedBy'));

  if (!imageUrl || !uploadedBy) {
    throw new Error('Datos incompletos para subir foto');
  }

  const [photo] = await sql<{ id: number }[]>`
    INSERT INTO photos (image_url, description, uploaded_by)
    VALUES (${imageUrl}, ${description}, ${uploadedBy})
    RETURNING id
  `;

  await sql`
    INSERT INTO reactions (photo_id, reaction_type, count)
    VALUES
      (${photo.id}, 'love', 0),
      (${photo.id}, 'celebration', 0),
      (${photo.id}, 'funny', 0)
    ON CONFLICT DO NOTHING
  `;

  revalidatePath('/blog');
}

export async function deletePhoto(photoId: number) {
  await sql`DELETE FROM photos WHERE id = ${photoId}`;
  revalidatePath('/blog');
}

export async function addComment(formData: FormData) {
  const photoId = Number(formData.get('photoId'));
  const authorName = String(formData.get('authorName') || 'Anónimo');
  const commentText = String(formData.get('commentText') || '');

  if (!photoId || !commentText) throw new Error('Comentario inválido');

  await sql`
    INSERT INTO comments (photo_id, author_name, comment_text)
    VALUES (${photoId}, ${authorName}, ${commentText})
  `;

  revalidatePath('/blog');
}

export async function addReaction(photoId: number, reactionType: 'love' | 'celebration' | 'funny') {
  await sql`
    INSERT INTO reactions (photo_id, reaction_type, count)
    VALUES (${photoId}, ${reactionType}, 1)
    ON CONFLICT (photo_id, reaction_type)
    DO UPDATE SET count = reactions.count + 1
  `;
  revalidatePath('/blog');
}

export async function createMember(formData: FormData) {
  const name = String(formData.get('name') || '');
  const nickname = String(formData.get('nickname') || '');
  const birthday = String(formData.get('birthday') || '');
  if (!name || !birthday) throw new Error('Datos del integrante inválidos');

  await sql`
    INSERT INTO members (name, nickname, birthday)
    VALUES (${name}, ${nickname || null}, ${birthday})
  `;

  revalidatePath('/integrantes');
  revalidatePath('/blog');
  revalidatePath('/cumples');
}

export async function updateMember(formData: FormData) {
  const id = Number(formData.get('id'));
  const name = String(formData.get('name') || '');
  const nickname = String(formData.get('nickname') || '');
  const birthday = String(formData.get('birthday') || '');

  if (!id || !name || !birthday) throw new Error('Datos para actualizar inválidos');

  await sql`
    UPDATE members
    SET name = ${name}, nickname = ${nickname || null}, birthday = ${birthday}
    WHERE id = ${id}
  `;

  revalidatePath('/integrantes');
  revalidatePath('/blog');
  revalidatePath('/cumples');
}

export async function deleteMember(id: number) {
  await sql`DELETE FROM members WHERE id = ${id}`;
  revalidatePath('/integrantes');
  revalidatePath('/blog');
  revalidatePath('/cumples');
}

export async function getPhotosAction(page = 1) {
  return getPhotos(page);
}

export async function getBirthdaysAction() {
  return getBirthdays();
}
