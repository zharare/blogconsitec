import { cache } from 'react';
import { sql } from './db';
import { PhotoFeedItem } from './types';

export const PAGE_SIZE = 20;

export const getMembers = cache(async () => {
  return sql`SELECT * FROM members ORDER BY name ASC`;
});

export const getPhotos = cache(async (page = 1) => {
  const offset = (page - 1) * PAGE_SIZE;
  const [countResult] = await sql<{ total: string }[]>`SELECT COUNT(*)::text as total FROM photos`;

  const rows = await sql<
    {
      id: number;
      image_url: string;
      description: string | null;
      created_at: string;
      uploaded_by: number | null;
      uploader_name: string | null;
      comment_id: number | null;
      author_name: string | null;
      comment_text: string | null;
      comment_created_at: string | null;
      reaction_type: 'love' | 'celebration' | 'funny' | null;
      reaction_count: number | null;
    }[]
  >`
    SELECT p.id, p.image_url, p.description, p.created_at, p.uploaded_by, m.name as uploader_name,
           c.id AS comment_id, c.author_name, c.comment_text, c.created_at as comment_created_at,
           r.reaction_type, r.count as reaction_count
    FROM photos p
    LEFT JOIN members m ON m.id = p.uploaded_by
    LEFT JOIN comments c ON c.photo_id = p.id
    LEFT JOIN reactions r ON r.photo_id = p.id
    ORDER BY p.created_at DESC, c.created_at ASC
    LIMIT ${PAGE_SIZE} OFFSET ${offset}
  `;

  const map = new Map<number, PhotoFeedItem>();
  rows.forEach((row) => {
    if (!map.has(row.id)) {
      map.set(row.id, {
        id: row.id,
        image_url: row.image_url,
        description: row.description,
        created_at: row.created_at,
        uploaded_by: row.uploaded_by,
        uploader_name: row.uploader_name,
        comments: [],
        reactions: { love: 0, celebration: 0, funny: 0 }
      });
    }

    const item = map.get(row.id)!;
    if (row.comment_id && !item.comments.find((c) => c.id === row.comment_id)) {
      item.comments.push({
        id: row.comment_id,
        author_name: row.author_name || 'Anónimo',
        comment_text: row.comment_text || '',
        created_at: row.comment_created_at || new Date().toISOString()
      });
    }

    if (row.reaction_type) {
      item.reactions[row.reaction_type] = row.reaction_count || 0;
    }
  });

  return {
    data: Array.from(map.values()),
    totalPages: Math.max(1, Math.ceil(Number(countResult.total) / PAGE_SIZE))
  };
});

export const getBirthdays = cache(async () => {
  return sql<
    {
      id: number;
      name: string;
      nickname: string | null;
      birthday: string;
      next_birthday: string;
      days_until: number;
    }[]
  >`
WITH enriched AS (
  SELECT id, name, nickname, birthday,
    CASE
      WHEN make_date(EXTRACT(YEAR FROM CURRENT_DATE)::int, EXTRACT(MONTH FROM birthday)::int, EXTRACT(DAY FROM birthday)::int) >= CURRENT_DATE
      THEN make_date(EXTRACT(YEAR FROM CURRENT_DATE)::int, EXTRACT(MONTH FROM birthday)::int, EXTRACT(DAY FROM birthday)::int)
      ELSE make_date(EXTRACT(YEAR FROM CURRENT_DATE)::int + 1, EXTRACT(MONTH FROM birthday)::int, EXTRACT(DAY FROM birthday)::int)
    END as next_birthday
  FROM members
)
SELECT *, (next_birthday - CURRENT_DATE) as days_until
FROM enriched
ORDER BY next_birthday ASC;
`;
});
