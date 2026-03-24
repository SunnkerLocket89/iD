class Parent1 {}
class Child1 extends Parent1 {}
const child1 = iD.utilCreateClass(Child1);

class Parent2 {}
class Child2 extends Parent2 {}
const child2 = iD.utilCreateClass(Child2);

describe(iD.utilCreateClass, () => {
  it('implements instanceof correctly', () => {
    const fromClass1 = new Child1();
    const fromFunc1 = child1();

    // concrete class
    expect(fromClass1).toBeInstanceOf(Child1);
    expect(fromClass1).toBeInstanceOf(child1);
    expect(fromFunc1).toBeInstanceOf(Child1);
    expect(fromFunc1).toBeInstanceOf(child1);

    expect(fromClass1).not.toBeInstanceOf(Child2);
    expect(fromClass1).not.toBeInstanceOf(child2);
    expect(fromFunc1).not.toBeInstanceOf(Child2);
    expect(fromFunc1).not.toBeInstanceOf(child2);

    // parent (abstract) class
    expect(fromClass1).toBeInstanceOf(Parent1);
    expect(fromFunc1).toBeInstanceOf(Parent1);

    expect(fromClass1).not.toBeInstanceOf(Parent2);
    expect(fromFunc1).not.toBeInstanceOf(Parent2);
  });
});
