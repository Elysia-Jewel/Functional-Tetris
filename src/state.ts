// Functions and definitions of game state objects and state management.
import {
  State,
  Cube,
  Color,
  Shape,
  Block as BlockUnit,
  Tetromino,
  Viewport,
  Constants,
  Direction,
  Action,
} from "./types";
import { RNG } from "./util";
export { initialState, InputEvent, TickEvent, reduceState };

/** Constructors */
const createCube = (x: number, y: number, color: Color): Cube => {
  return {
    height: BlockUnit.HEIGHT,
    width: BlockUnit.WIDTH,
    x: x,
    y: y,
    fill: color,
  };
};

/**
 * Represents a Block Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in a 2x2 square.
 */
class Block implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "yellow";
  
  /**
   * Constructs a Block Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "Block";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH, this.y, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y + BlockUnit.HEIGHT,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 2;
    this.height = BlockUnit.HEIGHT * 2;
  }
}

/**
 * Represents a T-Shape Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in the shape of the letter "T".
 */
class TShape implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "purple";

  /**
   * Constructs a T-Shape Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "TShape";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH * 2, this.y, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y + BlockUnit.HEIGHT,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 3;
    this.height = BlockUnit.HEIGHT * 2;
  }
}

/**
 * Represents an L-Shape Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in an "L" shape.
 */
class LShape implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "blue";

  /**
   * Constructs an L-Shape Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "LShape";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT * 2, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y + BlockUnit.HEIGHT * 2,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 2;
    this.height = BlockUnit.HEIGHT * 3;
  }
}

/**
 * Represents a Reverse L-Shape Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in a reverse "L" shape.
 */
class ReverseLShape implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "orange";

  /**
   * Constructs a Reverse L-Shape Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "ReverseLShape";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH, this.y, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y - BlockUnit.HEIGHT,
        this.fill
      ),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y - BlockUnit.HEIGHT * 2,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 2;
    this.height = BlockUnit.HEIGHT * 3;
  }
}

/**
 * Represents a Z-Shape Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in the shape of the letter "Z".
 */
class ZShape implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "red";
  /**
   * Constructs a Z-Shape Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "ZShape";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH, this.y, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y + BlockUnit.HEIGHT,
        this.fill
      ),
      createCube(
        this.x + BlockUnit.WIDTH * 2,
        this.y + BlockUnit.HEIGHT,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 3;
    this.height = BlockUnit.HEIGHT * 2;
  }
}

/**
 * Represents a Reverse Z-Shape Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in a reverse "Z" shape.
 */
class ReverseZShape implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "green";

  /**
   * Constructs a Reverse Z-Shape Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "ReverseZShape";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x + BlockUnit.WIDTH, this.y, this.fill),
      createCube(
        this.x + BlockUnit.WIDTH,
        this.y - BlockUnit.HEIGHT,
        this.fill
      ),
      createCube(
        this.x + BlockUnit.WIDTH * 2,
        this.y - BlockUnit.HEIGHT,
        this.fill
      ),
    ];
    this.width = BlockUnit.WIDTH * 3;
    this.height = BlockUnit.HEIGHT * 2;
  }
}

/**
 * Represents a Straight Tetrimino.
 * This Tetrimino consists of 4 cubes arranged in a straight line.
 */
class Straight implements Tetromino {
  public readonly id: Shape;
  public readonly cubes: Cube[];
  public readonly width: number;
  public readonly height: number;
  public readonly fill: Color = "cyan";

  /**
   * Constructs a Straight Tetrimino at the specified position (x, y).
   * @param x The x-coordinate of the Tetrimino's top-left corner.
   * @param y The y-coordinate of the Tetrimino's top-left corner.
   */
  constructor(public readonly x: number, public readonly y: number) {
    this.id = "Straight";
    this.cubes = [
      createCube(this.x, this.y, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT * 2, this.fill),
      createCube(this.x, this.y + BlockUnit.HEIGHT * 3, this.fill),
    ];
    this.width = BlockUnit.WIDTH;
    this.height = BlockUnit.HEIGHT * 4;
  }
}

/**
 * Creates a specific Tetrimino based on the given shape ID, at the specified position (x, y).
 * @param id The shape ID of the Tetrimino to create.
 * @param x The x-coordinate of the Tetrimino's top-left corner.
 * @param y The y-coordinate of the Tetrimino's top-left corner.
 * @returns A Tetromino object of the specified shape.
 */
const createTetrimino =
  (id: Shape) =>
  (x: number, y: number): Tetromino => {
    switch (id) {
      case "Block":
        return new Block(x, y);
      case "TShape":
        return new TShape(x, y);
      case "LShape":
        return new LShape(x, y);
      case "ReverseLShape":
        return new ReverseLShape(x, y);
      case "ZShape":
        return new ZShape(x, y);
      case "ReverseZShape":
        return new ReverseZShape(x, y);
      case "Straight":
        return new Straight(x, y);
    }
  };

/**
 * Creates a random Tetrimino at the initial position (0, 0).
 * The choice of Tetrimino is based on a random number generated using a random number generator.
 * @returns A randomly selected Tetromino.
 */
const createRandomTetrimino = (): Tetromino => {
  const rand = RNG.scale(RNG.hash(Math.random()));
  const id: Shape =
    rand >= -1 && rand < -0.72
      ? "Block"
      : rand >= -0.72 && rand < -0.45
      ? "TShape"
      : rand >= -0.45 && rand < -0.17
      ? "LShape"
      : rand >= -0.17 && rand < 0.1
      ? "ReverseLShape"
      : rand >= 0.1 && rand < 0.4
      ? "ZShape"
      : rand >= 0.4 && rand < 0.68
      ? "ReverseZShape"
      : rand >= 0.68 && rand < 1
      ? "Straight"
      : "Straight";

  // Create and return the selected Tetrimino at the initial position (0, 0).
  return createTetrimino(id)(0, 0);
};

/** Initial game state */

const initialState: State = {
  gameEnd: false,
  level: 1,
  score: 0,
  highscore: 0,
  tetriminoes: [],
  board: Array.apply(null, Array(Constants.GRID_HEIGHT)).map((_) =>
    Array.apply(null, Array(Constants.GRID_WIDTH)).map((_) => 0)
  ),
  current: new Block(Viewport.CANVAS_WIDTH / 2 - BlockUnit.WIDTH, 40),
} as const;

/**
 * Update the state to change the direction the rectangle
 * is going in.
 */
const changeXPos = (s: State, direction: Direction): State => {
  switch (direction) {
    case "left":
      return {
        ...s,
        current: { ...s.current, x: s.current.x - BlockUnit.WIDTH },
      };
    case "right":
      return {
        ...s,
        current: { ...s.current, x: s.current.x + BlockUnit.WIDTH },
      };
    case "down":
      return {
        ...s,
        current: { ...s.current, y: s.current.y + BlockUnit.HEIGHT },
      };
  }
};

// add current tetrimino to list of tetriminoes, then generate a new tetrimino for current
const addPermanentTetrimino = (s: State, t: Tetromino): State => {
  // add to list
  const { board, tetriminoes, current, ...rest } = s;
  const head = board.slice(0, t.y / BlockUnit.HEIGHT);
  const tail = board.slice((t.y + t.height) / BlockUnit.HEIGHT );

  const affected = board.slice(
    t.y / BlockUnit.HEIGHT,
    (t.y + t.height) / BlockUnit.HEIGHT 
  );
  // current implementation is for Block tetriminoes only
  const newAffected = affected.map((row) =>
    row.map((empty, j) =>
      j === t.x / BlockUnit.WIDTH || j === t.x / BlockUnit.WIDTH + 1 ? 1 : empty
    )
  );
  const newBoard = head.concat(newAffected).concat(tail);

  return {
    board: newBoard,
    tetriminoes: tetriminoes.concat(t),
    current: new Block(Viewport.CANVAS_WIDTH / 2 - BlockUnit.WIDTH, 20),
    ...rest,
  };
};

/**
 * Return the final position of where the tetrimino should be
 * Checks and updates the bounds of the current Tetrimino within the game's canvas.
 *
 * @param state The current game state including the Tetrimino.
 * @returns The updated game state after ensuring the Tetrimino stays within bounds.
 */
const checkBounds = (state: State): State => {
  /**
   * Updates the state to ensure the Tetrimino stays within
   * the x-axis bounds.
   *
   * @param t The Tetrimino to check and update.
   * @returns The updated Tetrimino with corrected x-coordinate if out of bounds.
   */
  const boundX = (t: Tetromino): Tetromino => {
    const { x, width, ...rest } = t;

    if (x < 0) {
      return { x: 0, width: width, ...rest };
    }
    if (x + width > Viewport.CANVAS_WIDTH) {
      return { x: Viewport.CANVAS_WIDTH - width, width: width, ...rest };
    }

    return t;
  };

  /**
   * Updates the state to ensure the Tetrimino stays within
   * the y-axis bounds and handles collisions.
   *
   * @param t The Tetrimino to check and update.
   * @returns An object containing the updated Tetrimino and a flag if it reached the bottom or collided.
   */
  const boundY = (t: Tetromino): { newT: Tetromino; bottom?: boolean } => {
    const { x, y, width, height, ...rest } = t;

    // check for collision with another tetrimino
    const checkCollision = (): {
      collided: boolean;
      pos?: { x: number; y: number };
    } => {
      const firstElem = state.tetriminoes.findIndex(
        (tetrimino) =>
          x + width > tetrimino.x &&
          y + height > tetrimino.y
      );
      if (firstElem !== -1) {
        const pos = {
          x: state.tetriminoes[firstElem].x,
          y: state.tetriminoes[firstElem].y,
        };
        return { collided: true, pos: pos };
      }

      return { collided: false };
    };

    // reached the bottom
    if (y + height > Viewport.CANVAS_HEIGHT) {
      const t = {
        x: x,
        y: Viewport.CANVAS_HEIGHT - height,
        width: width,
        height: height,
        ...rest,
      };
      return { newT: t, bottom: true };
    }

    // collided with tetrimino
    const collidedPos = checkCollision().pos;
    if (collidedPos !== undefined) {
      const t = {
        x: x,
        y: collidedPos.y - height,
        width: width,
        height: height,
        ...rest,
      };
      return { newT: t, bottom: true };
    }

    // Reached the top of the canvas.
    if (y <0) {
      const t = {
        x: x,
        y: 0,
        width: width,
        height: height,
        ...rest,
      };
      return { newT: t};
    }

    return { newT: t };
  };

  const boundedX = boundX(state.current);
  const boundedXY = boundY(boundedX);
  
  // If Tetrimino reached the top, add it as a permanent Tetrimino and end the game.
  if (boundedXY.newT.y === 0) {
    return { ...addPermanentTetrimino(state, boundedXY.newT), gameEnd: true, current: boundedXY.newT };
  }

  // If Tetrimino reached the bottom, add it as a permanent Tetrimino.
  const newState = boundedXY.bottom
    ? addPermanentTetrimino(state, boundedXY.newT)
    : { ...state, current: boundedXY.newT };
  return newState;
};

/**
 * Clears completed rows in the game board and updates the game state.
 * This function removes rows that are entirely filled with Tetriminos and awards points.
 *
 * @param s The current game state.
 * @returns The updated game state after clearing completed rows.
 */
const clearWinRow = (s: State): State => {
  const {board, tetriminoes, score, ...rest} = s
  const newBoard = board.filter((row) => row.some((elem) => elem === 0));
  const emptyRows= Array.apply(null, Array(Constants.GRID_HEIGHT - newBoard.length)).map((_) =>
    Array.apply(null, Array(Constants.GRID_WIDTH)).map((_) => 0));
  
  const newList = newBoard.length < board.length? []: tetriminoes;
  const scored = score + (board.length - newBoard.length) * 100;
  
  return {...rest, board: [...emptyRows, ...newBoard], tetriminoes: newList, score: scored, highscore: scored > s.highscore? scored: s.highscore }
}

/** Event that represents an input */
class InputEvent implements Action {
  constructor(public readonly direction: Direction) {}

  apply = (s: State): State => {
    const newState = changeXPos(s, this.direction);
    const checkedBound = checkBounds(newState);
    return clearWinRow(checkedBound);
  };
}

/** Event that represents a tick to update the rectangle position */
class TickEvent implements Action {
  constructor() {}

  // Apply the TickEvent to update the game state.
  apply = (s: State): State => {
    // Get the current Tetrimino's properties.
    const { id, x, y } = s.current;
    // Create a new Tetrimino with the same id but moved one block unit down.
    const newTetrimino = createTetrimino(id)(x, y + BlockUnit.HEIGHT);
    // change Tetrimino's pos
    const newState = {
      ...s,
      current: newTetrimino,
    };
    // Check if the new state violates any game boundaries.
    const checkedBound = checkBounds(newState);
    // Clear completed rows and return the updated state.
    return clearWinRow(checkedBound);
  };
}

const reduceState = (s: State, a: Action): State => a.apply(s);
