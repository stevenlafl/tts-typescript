/** Coordinate names for reading, setting or rotating around an axis. */
type VectorLetterKeys = 'x' | 'y' | 'z';
/** Lua indices 1, 2 and 3 correspond to x, y and z. */
type VectorNumberKeys = 1 | 2 | 3;
type VectorTuple = [x: number, y: number, z: number];
type OrthoVectorTuple = [base: Vector, normal: Vector, binormal: Vector];

type VectorLetters = {
  [key in VectorLetterKeys]?: number;
};

type VectorNumbers = {
  [key in VectorNumberKeys]?: number;
};

type OrthoNormalizeTuple = {
  base: Vector;
  normal: Vector;
  binormal: Vector;
};

/**
 * A coordinate table. Pass it to `Vector(...)` when you need vector methods.
 * @see {@link https://api.tabletopsimulator.com/types/#vector | Vector keys}
 */
interface VectorInput extends VectorLetters, VectorNumbers {}

/**
 * A position, direction or rotation. Each coordinate has a name and a Lua index.
 * For example, `point.y` and `point[2]` refer to the same value.
 * Call `copy()` before an in-place operation to keep the original vector.
 * @see {@link https://api.tabletopsimulator.com/vector/#element-access-summary | Vector}
 */
interface Vector extends Required<VectorInput> {
  /**
   * Changes one coordinate by name or by its Lua index, then returns this vector.
   *
   * @example
   * ```ts
   * const target = self.getPosition().setAt('y', 3);
   * self.setPositionSmooth(target);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#setat | Vector.setAt}
   */
  setAt(k: VectorLetterKeys | VectorNumberKeys, value: number): this;

  /**
   * Updates this vector in place. Pass `undefined` to keep a coordinate.
   *
   * @example
   * ```ts
   * const point = Vector(5, 1, 7);
   * point.set(undefined, 4); // Now (5, 4, 7)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#set | Vector.set}
   */
  set(...args: Partial<VectorTuple>): this;

  /**
   * Returns x, y and z as three Lua values. Destructure them in that order.
   *
   * @example
   * ```ts
   * const [x, y, z] = self.getPosition().get();
   * self.setPosition(Vector(x, y + 1, z));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#get | Vector.get}
   */
  get(): LuaMultiReturn<VectorTuple>;

  /**
   * Creates an independent vector. Change the copy to keep the original position.
   *
   * @example
   * ```ts
   * const start = self.getPosition();
   * const raised = start.copy().add(Vector(0, 2, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#copy | Vector.copy}
   */
  copy(): Vector;

  /**
   * Adds an offset to this vector in place and returns it.
   *
   * @example
   * ```ts
   * const above = self.getPosition().add(Vector(0, 1, 0));
   * self.setPositionSmooth(above);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#add | Vector.add}
   */
  add(otherVec: Vector): this;

  /**
   * Subtracts the matching coordinates of `otherVec` from this vector in place.
   *
   * @example
   * ```ts
   * const offset = self.getPosition().sub(Vector(5, 1, 2));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sub | Vector.sub}
   */
  sub(otherVec: Vector): this;

  /**
   * Scales this vector in place. Pass a number for all axes or a vector for separate factors.
   *
   * @example
   * ```ts
   * const wider = self.getScale().scale(Vector(2, 1, 1));
   * self.setScale(wider);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#scale | Vector.scale}
   */
  scale(vecOrNum: Vector | number): this;

  /**
   * Shortens this vector in place if its length exceeds the limit. Its direction stays the same.
   *
   * @example
   * ```ts
   * self.setVelocity(self.getVelocity().clamp(5));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#clamp | Vector.clamp}
   */
  clamp(num: number): this;

  /**
   * Gives a nonzero vector unit length in place. Use `normalized()` to keep the original.
   *
   * @example
   * ```ts
   * const direction = Vector(3, 0, 4);
   * direction.normalize(); // Now (0.6, 0, 0.8)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#normalize | Vector.normalize}
   */
  normalize(): this;

  /**
   * Replaces this vector with the component parallel to `otherVec`.
   *
   * @example
   * ```ts
   * const vertical = self.getVelocity().project(Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#project | Vector.project}
   */
  project(otherVec: Vector): this;

  /**
   * Projects this vector onto a plane in place. Pass the direction perpendicular to the plane.
   *
   * @example
   * ```ts
   * const horizontal = self.getVelocity().projectOnPlane(Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#projectonplane | Vector.projectOnPlane}
   */
  projectOnPlane(otherVec: Vector): this;

  /**
   * Reflects this vector in place across a plane. Pass the normal of the surface it hits.
   *
   * @example
   * ```ts
   * const bounce = Vector(3, -2, 0).reflect(Vector(0, 1, 0)); // (3, 2, 0)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#reflect | Vector.reflect}
   */
  reflect(otherVec: Vector): this;

  /**
   * Reverses this vector in place by negating each coordinate.
   *
   * @example
   * ```ts
   * self.setVelocity(self.getVelocity().inverse());
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#inverse | Vector.inverse}
   */
  inverse(): this;

  /**
   * Updates this point by moving up to `num` units toward `otherVec` without overshooting.
   *
   * @example
   * ```ts
   * const step = self.getPosition().moveTowards(Vector(4, 2, 0), 0.5);
   * self.setPosition(step);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#movetowards | Vector.moveTowards}
   */
  moveTowards(otherVec: Vector, num: number): this;

  /**
   * Turns this vector toward `target` in place by up to `maxAngle` degrees.
   * A negative angle turns it away.
   *
   * @example
   * ```ts
   * const direction = self.getTransformForward();
   * direction.rotateTowards(Vector(1, 0, 1), 15);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotatetowards | Vector.rotateTowards}
   */
  rotateTowards(target: Vector, maxAngle: number): this;

  /**
   * Turns this vector in place by up to `maxAngle` degrees. The target must have length 1.
   *
   * @example
   * ```ts
   * const target = Vector(2, 0, 1).normalized();
   * const direction = self.getTransformForward().rotateTowardsUnit(target, 10);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotatetowardsunit | Vector.rotateTowardsUnit}
   */
  rotateTowardsUnit(target: Vector, maxAngle: number): this;

  /**
   * Rotates this vector in place around the chosen axis. The angle is in degrees.
   *
   * @example
   * ```ts
   * const side = self.getTransformForward().rotateOver('y', 90);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotateover | Vector.rotateOver}
   */
  rotateOver(axis: VectorLetterKeys, angle: number): this;

  /**
   * Returns the dot product. It is positive when the angle between the vectors is under 90 degrees.
   *
   * @example
   * ```ts
   * const movingForward = self.getVelocity().dot(self.getTransformForward()) > 0;
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#dot | Vector.dot}
   */
  dot(vec2: Vector): number;

  /**
   * Returns the length of this vector. For a velocity, this gives the speed.
   *
   * @example
   * ```ts
   * const speed = self.getVelocity().magnitude();
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#magnitude | Vector.magnitude}
   */
  magnitude(): number;

  /**
   * Returns the squared length. Compare it with a squared speed limit to skip the square root.
   *
   * @example
   * ```ts
   * const tooFast = self.getVelocity().sqrMagnitude() > 5 * 5;
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sqrmagnitude | Vector.sqrMagnitude}
   */
  sqrMagnitude(): number;

  /**
   * Measures the straight-line distance from this point to `p2`.
   *
   * @example
   * ```ts
   * const distance = self.getPosition().distance(Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#distance | Vector.distance}
   */
  distance(p2: Vector): number;

  /**
   * Returns the squared distance to `p2`. Compare it with the squared radius to check range.
   *
   * @example
   * ```ts
   * const inRange = self.getPosition().sqrDistance(Vector(4, 2, 1)) <= 3 * 3;
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sqrdistance | Vector.sqrDistance}
   */
  sqrDistance(p2: Vector): number;

  /**
   * Checks whether two vectors are approximately equal. Set `margin` to adjust the tolerance.
   *
   * @example
   * ```ts
   * const atStart = self.getPosition().equals(Vector(2, 1, -3));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#equals | Vector.equals}
   */
  equals(vec2: Vector, margin?: number): boolean;

  /**
   * Formats the coordinates as one string with an optional label.
   *
   * @example
   * ```ts
   * print(self.getPosition().string('Start'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#string | Vector.string}
   */
  string(prefix?: string): string;

  /**
   * Returns the smaller angle between two directions in degrees, from 0 to 180.
   *
   * @example
   * ```ts
   * const tilt = self.getTransformUp().angle(Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#angle | Vector.angle}
   */
  angle(vec2: Vector): number;

  /**
   * Returns the cross product as a new vector. Reversing the inputs flips its direction.
   *
   * @example
   * ```ts
   * const right = Vector(0, 1, 0).cross(Vector(0, 0, 1)); // (1, 0, 0)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#cross | Vector.cross}
   */
  cross(vec2: Vector): Vector;

  /**
   * Returns a point along the segment. Use `t = 0` for this point and `t = 1` for `p2`.
   *
   * @example
   * ```ts
   * const halfway = self.getPosition().lerp(Vector(5, 1, 0), 0.5);
   * self.setPositionSmooth(halfway);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#lerp | Vector.lerp}
   */
  lerp(p2: Vector, t: number): Vector;

  /**
   * Returns a unit vector in the same direction, leaving the original length intact.
   *
   * @example
   * ```ts
   * const offset = Vector(3, 0, 4);
   * const direction = offset.normalized(); // offset still has length 5
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#normalized | Vector.normalized}
   */
  normalized(): Vector;

  /**
   * Returns three mutually perpendicular unit vectors. The first follows this direction.
   * Pass `binormalPlanar` to guide the orientation of the other two.
   *
   * @example
   * ```ts
   * const aim = Vector(1, 0, 2);
   * const [base, normal, binormal] = aim.orthoNormalize(Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#orthonormalize | Vector.orthoNormalize}
   */
  orthoNormalize(binormalPlanar?: Vector): LuaMultiReturn<OrthoVectorTuple>;

  /**
   * Returns a new vector with `1/x`, `1/y` and `1/z`. A zero coordinate raises an error.
   *
   * @example
   * ```ts
   * const undoScale = Vector(2, 1, 4).reciprocal(); // (0.5, 1, 0.25)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#methods-not-modifying-self | Vector.reciprocal}
   */
  reciprocal(): Vector;

  /**
   * Returns three headings in degrees, one around each axis in x, y, z order.
   *
   * @example
   * ```ts
   * const [aroundX, aroundY, aroundZ] = self.getTransformForward().heading();
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#heading | Vector.heading}
   */
  heading(): LuaMultiReturn<VectorTuple>;

  /**
   * Returns the heading in degrees around one axis. Use `y` for a heading along the tabletop.
   *
   * @example
   * ```ts
   * const yaw = self.getTransformForward().heading('y');
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#heading | Vector.heading}
   */
  heading(axis: VectorLetterKeys): number;
}

/**
 * Creates vectors and exposes their methods as functions. For example,
 * `Vector.add(a, b)` changes `a`, just like `a.add(b)`.
 * @see {@link https://api.tabletopsimulator.com/vector/#methods-summary | Vector methods}
 */
interface VectorConstructor {
  /**
   * Sets one coordinate of `vector` and returns it. Lua indices 1, 2 and 3 mean x, y and z.
   *
   * @example
   * ```ts
   * const point = Vector(5, 1, 2);
   * Vector.setAt(point, 2, 4); // Now (5, 4, 2)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#setat | Vector.setAt}
   */
  setAt(
    this: void,
    vector: Vector,
    key: VectorLetterKeys | VectorNumberKeys,
    value: number
  ): Vector;

  /**
   * Updates `vector` in place. Omitted coordinates and `undefined` keep their previous values.
   *
   * @example
   * ```ts
   * const spot = Vector(3, 5, 7);
   * Vector.set(spot, 1, undefined, 2); // Now (1, 5, 2)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#set | Vector.set}
   */
  set(this: void, vector: Vector, ...args: Partial<VectorTuple>): Vector;

  /**
   * Unpacks `vector` into three Lua return values in x, y, z order.
   *
   * @example
   * ```ts
   * const [x, y, z] = Vector.get(self.getScale());
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#get | Vector.get}
   */
  get(this: void, vector: Vector): LuaMultiReturn<VectorTuple>;

  /**
   * Creates a vector you can edit without changing `vector`.
   *
   * @example
   * ```ts
   * const origin = self.getPosition();
   * const destination = Vector.copy(origin).setAt('z', 8);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#copy | Vector.copy}
   */
  copy(this: void, vector: Vector): Vector;

  /**
   * Adds `other` to `vector` in place and returns the updated vector.
   *
   * @example
   * ```ts
   * const target = self.getPosition();
   * Vector.add(target, self.getTransformForward());
   * self.setPositionSmooth(target);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#add | Vector.add}
   */
  add(this: void, vector: Vector, other: Vector): Vector;

  /**
   * Subtracts `other` from `vector` in place and returns the difference.
   *
   * @example
   * ```ts
   * const end = Vector(6, 1, 4);
   * const delta = Vector.sub(end, Vector(2, 1, 1)); // end is now (4, 0, 3)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sub | Vector.sub}
   */
  sub(this: void, vector: Vector, other: Vector): Vector;

  /**
   * Multiplies `vector` in place by one factor or by a separate factor for each axis.
   *
   * @example
   * ```ts
   * const velocity = self.getVelocity();
   * self.setVelocity(Vector.scale(velocity, 0.5));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#scale | Vector.scale}
   */
  scale(this: void, vector: Vector, factor: Vector | number): Vector;

  /**
   * Caps the length of `vector` in place while preserving its direction.
   *
   * @example
   * ```ts
   * const offset = Vector(6, 0, 8);
   * Vector.clamp(offset, 5); // Now (3, 0, 4)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#clamp | Vector.clamp}
   */
  clamp(this: void, vector: Vector, limit: number): Vector;

  /**
   * Scales a nonzero `vector` in place to length 1 and returns it.
   *
   * @example
   * ```ts
   * const aim = Vector(3, 0, 4);
   * Vector.normalize(aim);
   * self.setVelocity(aim);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#normalize | Vector.normalize}
   */
  normalize(this: void, vector: Vector): Vector;

  /**
   * Replaces `vector` with its projection along `other`.
   *
   * @example
   * ```ts
   * const velocity = self.getVelocity();
   * const forwardPart = Vector.project(velocity, self.getTransformForward());
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#project | Vector.project}
   */
  project(this: void, vector: Vector, other: Vector): Vector;

  /**
   * Removes the part of `vector` along the plane normal in place.
   *
   * @example
   * ```ts
   * const offset = Vector(4, 9, 2);
   * Vector.projectOnPlane(offset, Vector(0, 1, 0)); // Now (4, 0, 2)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#projectonplane | Vector.projectOnPlane}
   */
  projectOnPlane(this: void, vector: Vector, normal: Vector): Vector;

  /**
   * Reflects `vector` in place. The second vector gives the surface normal.
   *
   * @example
   * ```ts
   * const bounce = Vector.reflect(self.getVelocity(), Vector(0, 1, 0));
   * self.setVelocity(bounce);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#reflect | Vector.reflect}
   */
  reflect(this: void, vector: Vector, other: Vector): Vector;

  /**
   * Reverses the direction of `vector` in place without changing its length.
   *
   * @example
   * ```ts
   * const backward = Vector.inverse(self.getTransformForward());
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#inverse | Vector.inverse}
   */
  inverse(this: void, vector: Vector): Vector;

  /**
   * Updates `vector` by moving it toward `target` by at most `distance` units.
   *
   * @example
   * ```ts
   * const point = Vector(1, 2, 3);
   * Vector.moveTowards(point, Vector(1, 2, 4), 2); // Stops at (1, 2, 4)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#movetowards | Vector.moveTowards}
   */
  moveTowards(this: void, vector: Vector, target: Vector, distance: number): Vector;

  /**
   * Turns `vector` toward `target` in place by up to `maxAngle` degrees.
   *
   * @example
   * ```ts
   * const aim = Vector(0, 0, 1);
   * Vector.rotateTowards(aim, Vector(1, 0, 0), 30);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotatetowards | Vector.rotateTowards}
   */
  rotateTowards(this: void, vector: Vector, target: Vector, maxAngle: number): Vector;

  /**
   * Turns `vector` in place toward a unit vector. Set `maxAngle` in degrees.
   *
   * @example
   * ```ts
   * const direction = self.getTransformForward();
   * Vector.rotateTowardsUnit(direction, Vector(1, 0, 0), 5);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotatetowardsunit | Vector.rotateTowardsUnit}
   */
  rotateTowardsUnit(this: void, vector: Vector, target: Vector, maxAngle: number): Vector;

  /**
   * Rotates `vector` in place by `angle` degrees around x, y or z.
   *
   * @example
   * ```ts
   * const offset = Vector(0, 0, 3);
   * Vector.rotateOver(offset, 'y', 90); // Now (3, 0, 0)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#rotateover | Vector.rotateOver}
   */
  rotateOver(this: void, vector: Vector, axis: VectorLetterKeys, angle: number): Vector;

  /**
   * Builds a 3D vector from x, y and z. Positive y points up in world space.
   *
   * @example
   * ```ts
   * const aboveCenter = Vector(0, 3, 0);
   * self.setPositionSmooth(aboveCenter);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#constructors-summary | Vector}
   */
  (this: void, x: number, y: number, z: number): Vector;

  /**
   * Reads a coordinate table. Named coordinates take precedence over numeric keys.
   *
   * @example
   * ```ts
   * const target = Vector({ x: 4, y: 1, z: -2 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#constructors-summary | Vector}
   */
  (this: void, t: VectorInput): Vector;

  /**
   * Creates a vector from a tuple in x, y, z order.
   *
   * @example
   * ```ts
   * const offset = Vector([0, 2, 0]);
   * self.setPosition(self.getPosition().add(offset));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#constructors-summary | Vector}
   */
  (this: void, t: VectorTuple): Vector;

  /**
   * Creates the same vector as `Vector(...)` from three coordinates or one table.
   *
   * @example
   * ```ts
   * const corner = Vector.new(-5, 1, 3);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#constructors-summary | Vector.new}
   */
  new: (this: void, x: number | VectorInput | VectorTuple, y?: number, z?: number) => Vector;

  /**
   * Builds a new vector from the smaller value on each axis.
   *
   * @example
   * ```ts
   * const low = Vector.min(Vector(4, 1, 2), Vector(-4, 3, 5)); // (-4, 1, 2)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#vectormin | Vector.min}
   */
  min(this: void, vec1: Vector, vec2: Vector): Vector;

  /**
   * Builds a new vector from the larger value on each axis.
   *
   * @example
   * ```ts
   * const high = Vector.max(Vector(4, 1, 2), Vector(-4, 3, 5)); // (4, 3, 5)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#vectormax | Vector.max}
   */
  max(this: void, vec1: Vector, vec2: Vector): Vector;

  /**
   * Returns the offset from `vector1` to `vector2` without changing either point.
   *
   * @example
   * ```ts
   * const start = Vector(1, 2, 3);
   * const offset = Vector.between(start, Vector(4, 2, 1)); // (3, 0, -2)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#vectorbetween | Vector.between}
   */
  between(this: void, vector1: Vector, vector2: Vector): Vector;

  /**
   * Returns the dot product. For unit vectors it ranges from -1 for opposite directions
   * to 1 for matching directions.
   *
   * @example
   * ```ts
   * const alignment = Vector.dot(self.getTransformUp(), Vector(0, 1, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#dot | Vector.dot}
   */
  dot(this: void, vec1: Vector, vec2: Vector): number;

  /**
   * Returns the length of `vec1`.
   *
   * @example
   * ```ts
   * const length = Vector.magnitude(Vector(3, 0, 4)); // 5
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#magnitude | Vector.magnitude}
   */
  magnitude(this: void, vec1: Vector): number;

  /**
   * Sums the squares of all three coordinates.
   *
   * @example
   * ```ts
   * const lengthSquared = Vector.sqrMagnitude(Vector(3, 0, 4)); // 25
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sqrmagnitude | Vector.sqrMagnitude}
   */
  sqrMagnitude(this: void, vec1: Vector): number;

  /**
   * Measures the straight-line distance between two points.
   *
   * @example
   * ```ts
   * const start = Vector(2, 1, 3);
   * const distance = Vector.distance(start, Vector(5, 1, 7)); // 5
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#distance | Vector.distance}
   */
  distance(this: void, p1: Vector, p2: Vector): number;

  /**
   * Returns the squared distance between two points. Compare it with the square of a range limit.
   *
   * @example
   * ```ts
   * const target = Vector(6, 1, 0);
   * const nearby = Vector.sqrDistance(self.getPosition(), target) <= 2 * 2;
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#sqrdistance | Vector.sqrDistance}
   */
  sqrDistance(this: void, p1: Vector, p2: Vector): number;

  /**
   * Compares two vectors with an optional tolerance for small differences.
   *
   * @example
   * ```ts
   * const near = Vector.equals(Vector(1, 2, 3), Vector(1, 2, 3.01)); // true
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#equals | Vector.equals}
   */
  equals(this: void, vec1: Vector, vec2: Vector, margin?: number): boolean;

  /**
   * Formats the vector and optional label as a single string.
   *
   * @example
   * ```ts
   * print(Vector.string(self.getVelocity(), 'Velocity'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#string | Vector.string}
   */
  string(this: void, vec1: Vector, prefix?: string): string;

  /**
   * Returns the unsigned angle between two directions, in degrees up to 180.
   *
   * @example
   * ```ts
   * const turn = Vector.angle(Vector(0, 0, 1), Vector(1, 0, 0)); // 90
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#angle | Vector.angle}
   */
  angle(this: void, vec1: Vector, vec2: Vector): number;

  /**
   * Returns the cross product. For nonparallel vectors it points perpendicular to both inputs.
   *
   * @example
   * ```ts
   * const edgeA = Vector(2, 0, 0);
   * const edgeB = Vector(0, 0, 3);
   * const normal = Vector.cross(edgeA, edgeB).normalized();
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#cross | Vector.cross}
   */
  cross(this: void, vec1: Vector, vec2: Vector): Vector;

  /**
   * Interpolates between `p1` and `p2`. A fraction of 0 gives `p1` and 1 gives `p2`.
   *
   * @example
   * ```ts
   * const quarter = Vector.lerp(Vector(2, 1, 0), Vector(10, 1, 0), 0.25); // (4, 1, 0)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#lerp | Vector.lerp}
   */
  lerp(this: void, p1: Vector, p2: Vector, t: number): Vector;

  /**
   * Makes a unit vector in the direction of `vec1` without changing `vec1`.
   *
   * @example
   * ```ts
   * const route = Vector(6, 0, 8);
   * const direction = Vector.normalized(route); // (0.6, 0, 0.8)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#normalized | Vector.normalized}
   */
  normalized(this: void, vec1: Vector): Vector;

  /**
   * Builds three perpendicular unit vectors, starting with the direction of `vec1`.
   * The optional second input guides how the other axes turn around that direction.
   *
   * @example
   * ```ts
   * const axis = self.getTransformForward();
   * const [base, normal, binormal] = Vector.orthoNormalize(axis);
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#orthonormalize | Vector.orthoNormalize}
   */
  orthoNormalize(
    this: void,
    vec1: Vector,
    binormalPlanar?: Vector
  ): LuaMultiReturn<OrthoVectorTuple>;

  /**
   * Divides 1 by each coordinate and returns a new vector. All three coordinates must be nonzero.
   *
   * @example
   * ```ts
   * const scale = Vector(2, 4, 1);
   * const unscaled = Vector(6, 8, 1).scale(Vector.reciprocal(scale)); // (3, 2, 1)
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#methods-not-modifying-self | Vector.reciprocal}
   */
  reciprocal(this: void, vec1: Vector): Vector;

  /**
   * Returns the headings around x, y and z as three separate angles in degrees.
   *
   * @example
   * ```ts
   * const [aroundX, aroundY, aroundZ] = Vector.heading(Vector(1, 2, 3));
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#heading | Vector.heading}
   */
  heading(this: void, vec1: Vector): LuaMultiReturn<VectorTuple>;

  /**
   * Returns one angle in degrees around the requested axis.
   *
   * @example
   * ```ts
   * const yaw = Vector.heading(Vector(1, 0, 1), 'y');
   * ```
   * @see {@link https://api.tabletopsimulator.com/vector/#heading | Vector.heading}
   */
  heading(this: void, vec1: Vector, axis: VectorLetterKeys): number;
}

/**
 * Creates 3D vectors. TypeScriptToLua compiles `point.add(offset)` to `point:add(offset)`
 * and keeps `Vector.add(point, offset)` as a dot call.
 *
 * @example
 * ```ts
 * const target = self.getPosition().add(Vector(0, 2, 0));
 * self.setPositionSmooth(target);
 * ```
 * @see {@link https://api.tabletopsimulator.com/vector/ | Vector}
 */
declare var Vector: VectorConstructor;
