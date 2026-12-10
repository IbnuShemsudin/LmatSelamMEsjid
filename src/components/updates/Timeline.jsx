import React from 'react';
import { sortUpdatesDesc } from '../../utils/sortUpdates';
import { UpdateItem } from './UpdateItem';

export function Timeline({ updates = [], projectMap = {}, onViewPhotos }) {
  const sorted = sortUpdatesDesc(updates);
  if (!sorted.length) return null;

  return (
    <ol className="relative before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-emerald-brand before:via-emerald-border before:to-gold-brand/40">
      {sorted.map((update, index) => (
        <UpdateItem
          key={update.id}
          update={update}
          projectMap={projectMap}
          isLatest={index === 0}
          onViewPhotos={onViewPhotos}
        />
      ))}
    </ol>
  );
}
