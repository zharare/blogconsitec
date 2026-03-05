'use client';

import { useState, useTransition } from 'react';
import { createPhoto } from '@/lib/actions';
import { UploadButton } from './uploadthing';
import { toast } from 'sonner';
import { compressImage } from '@/lib/image';

type Member = { id: number; name: string };

export function PhotoUploadModal({ members }: { members: Member[] }) {
  const [open, setOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [pending, startTransition] = useTransition();

  return (
    <>
      <button onClick={() => setOpen(true)} className="rounded-xl bg-slate-900 px-4 py-2 text-white dark:bg-white dark:text-black">
        Subir Foto
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-zinc-900">
            <h3 className="mb-3 text-xl font-semibold">Subir Foto</h3>
            <form
              action={(formData) => {
                formData.set('imageUrl', imageUrl);
                startTransition(async () => {
                  await createPhoto(formData);
                  toast.success('Foto subida correctamente');
                  setOpen(false);
                  setImageUrl('');
                });
              }}
              className="space-y-4"
            >
              <UploadButton
                endpoint="imageUploader"
                onBeforeUploadBegin={async (files) => Promise.all(files.map((f) => compressImage(f)))}
                onClientUploadComplete={(res) => {
                  setImageUrl(res?.[0]?.url || '');
                }}
                onUploadError={(error: Error) => toast.error(error.message)}
                className="ut-button:bg-slate-900 ut-button:dark:bg-white ut-button:dark:text-black"
              />
              {imageUrl && <p className="text-sm text-emerald-600">Imagen cargada ✓</p>}
              <textarea name="description" placeholder="Descripción" className="w-full rounded-xl border p-2 dark:bg-zinc-800" />
              <select name="uploadedBy" required className="w-full rounded-xl border p-2 dark:bg-zinc-800">
                <option value="">Subido por...</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setOpen(false)} className="rounded-xl border px-3 py-2">Cancelar</button>
                <button disabled={!imageUrl || pending} className="rounded-xl bg-blue-600 px-3 py-2 text-white disabled:opacity-50">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
