// Constants and types for game
export { Viewport, Constants, Block };
export type { Key, Cube, Tetromino, State, Color, Shape, Direction, Action };

/** Constants */

const Viewport = {
  CANVAS_WIDTH: 200,
  CANVAS_HEIGHT: 400,
  PREVIEW_WIDTH: 160,
  PREVIEW_HEIGHT: 80,
} as const;

const Constants = {
  TICK_RATE_MS: 500,
  GRID_WIDTH: 10,
  GRID_HEIGHT: 20,
} as const;

const Block = {
  WIDTH: Viewport.CANVAS_WIDTH / Constants.GRID_WIDTH,
  HEIGHT: Viewport.CANVAS_HEIGHT / Constants.GRID_HEIGHT,
};

/** User input */

type Key = "KeyS" | "KeyA" | "KeyD";

type Direction = "left" | "right" | "down";

/** Cube */

type Color =
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "purple"
  | "orange"
  | "cyan";

type Shape =
  | "Block"
  | "TShape"
  | "LShape"
  | "ReverseLShape"
  | "ZShape"
  | "ReverseZShape"
  | "Straight";

type Cube = Readonly<{
  height: number;
  width: number;
  x: number;
  y: number;
  fill: Color;
}>;

/** Game state */

type State = Readonly<{
  gameEnd: boolean;
  level: number;
  score: number;
  highscore: number;
  tetriminoes: ReadonlyArray<Tetromino>;
  board: GameBoard;
  current: Tetromino;
}>;

type GameBoard = ReadonlyArray<ReadonlyArray<number>>; // 0 = empty, 1 = filled

/**
 * Actions modify state
 */
interface Action {
  apply(s: State): State;
}

interface Tetromino {
  readonly id: Shape;
  readonly cubes: ReadonlyArray<Cube>;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly fill: Color;
}