import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ITEM_CATALOG, type ItemKind } from '../constants/items-catalog.constant';
import type { ConfiguratorStore } from '../store';
import { LocaleMessage } from '../../../../shared/components/locale-message';

interface AddItemDialogProps {
  store: ConfiguratorStore;
}

export const AddItemDialog: React.FC<AddItemDialogProps> = ({store}) => {
  return (
    <Dialog.Root>
      <Dialog.Trigger type="button">
        <LocaleMessage path="pages.modal.addItemTrigger"/>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50"/>
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-72
    -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-4">
          <Dialog.Title>
            <LocaleMessage path="pages.modal.addItemTitle"/>
          </Dialog.Title>
          <Dialog.Description>
            <LocaleMessage path="pages.modal.addItemDescription"/>
          </Dialog.Description>

          <div className="mt-3 grid gap-2">
            {(Object.keys(ITEM_CATALOG) as ItemKind[]).map((kind) => (
              <Dialog.Close key={kind} asChild>
                <button
                  type="button"
                  onClick={() => store.addItem(kind)}
                >
                  <LocaleMessage path={`products.${ITEM_CATALOG[kind].nameKey}`}/>
                </button>
              </Dialog.Close>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
