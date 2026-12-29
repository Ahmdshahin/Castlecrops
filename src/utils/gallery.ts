'use server';

import { supabaseAdmin as supabase } from '../services/supabaseAdmin';
import { requireAdminRole } from '../app/admin/actions';

export async function getGalleryImages(): Promise<{ name: string, url: string, created_at: string | null }[]> {
  await requireAdminRole();

  const { data: files, error } = await supabase.storage
    .from('media')
    .list('', {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' }
    });

  if (error || !files) {
    console.error('Error fetching gallery images:', error);
    return [];
  }

  // Filter out the `.emptyFolderPlaceholder` if it exists
  const validFiles = files.filter(f => f.name !== '.emptyFolderPlaceholder');

  return validFiles.map(file => {
    const { data } = supabase.storage.from('media').getPublicUrl(file.name);
    return {
      name: file.name,
      url: data.publicUrl,
      created_at: file.created_at
    };
  });
}
