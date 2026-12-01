import {observer} from "mobx-react-lite";
import type {ConfiguratorStore} from "../store.ts";
import {DeskSize} from "../constants/desk-size.constant.ts";

interface InspectorProps {
    store: ConfiguratorStore;
}

export const Inspector = observer(({ store }: InspectorProps)=>  {
    const item = store.selectedItem;

    if (!item) {
        return <p>Кликни на предмет на столе.</p>;
    }

    const maxX = DeskSize.DESK_WIDTH - item.width;

    return (
        <aside>
            <h2>{item.name}</h2>
            <p>x: {item.x} см, y: {item.y} см</p>

            <button
                type="button"
                disabled={item.x >= maxX}
                onClick={() => {
                    store.moveItem(item.id, Math.min(item.x + 5, maxX), item.y);
                }}
            >
                Сдвинуть вправо на 5 см
            </button>
        </aside>
    );
});