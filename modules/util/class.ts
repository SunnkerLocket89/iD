export type AnyClass = new (...args: any) => any;

export type ClassWithoutNew<T extends AnyClass> = T &
  ((...args: ConstructorParameters<T>) => InstanceType<T>);

/**
 * Wrapper for es6 classes that allows you to instantiate
 * them without using the `new` keyword. This is simpler
 * than updating >4,000 lines of code that don't use `new`.
 */
export function utilCreateClass<T extends AnyClass>(klass: T) {
  return new Proxy(klass, {
    apply: (Target, _this, args) => new Target(...args),
  }) as ClassWithoutNew<T>;
}
