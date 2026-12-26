// A copy of the list with one item moved to another place; the ones between shift by one.
export function moveItem<Item>(items: readonly Item[], fromIndex: number, toIndex: number): Item[] {
    const movedItems = [...items];
    movedItems.splice(toIndex, 0, ...movedItems.splice(fromIndex, 1));

    return movedItems;
}
