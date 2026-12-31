function objectBehaviorTest(this: void, obj: GObject) {
  const behavior = obj.getBehavior();
  if (behavior) {
    const stackable: boolean = behavior.stackable;
    const bag = behavior.container === 'InfiniteBag';
    const applied: boolean = obj.setBehavior(behavior);
  }
  obj.setBehavior({ interaction: 'Dice', impact_material: 'WOOD' });
  obj.setBehavior({ container: 'infinitebag', stackable: false });
  // @ts-expect-error Sand is not an impact material.
  obj.setBehavior({ impact_material: 'Sand' });
  // @ts-expect-error The setter takes a table even when no fields change.
  obj.setBehavior();
}

function objectMembersTest(this: void, obj: GObject) {
  const localMaterials: Material[] = obj.getMaterials();
  const allMaterials: Material[] = obj.getMaterialsInChildren();
  const contacts: boolean = obj.registerContacts();
  const triggers: boolean = obj.registerTriggers();
  const removedContacts: boolean = obj.unregisterContacts();
  const removedTriggers: boolean = obj.unregisterTriggers();
  // @ts-expect-error Only collision registration accepts a stay flag.
  obj.registerContacts(true);
}
