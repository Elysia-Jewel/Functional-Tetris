/**
 * Inside this file you will use the classes and functions from rx.js
 * to add visuals to the svg element in index.html, animate them, and make them interactive.
 *
 * Study and complete the tasks in observable exercises first to get ideas.
 *
 * Course Notes showing Asteroids in FRP: https://tgdwyer.github.io/asteroids/
 *
 * You will be marked on your functional programming style
 * as well as the functionality that you implement.
 *
 * Document your code!
 */

import "./style.css";

import { fromEvent, interval, merge, Subscription, Observable, timer } from "rxjs";
import { map, filter, scan, tap, mergeMap, debounce, debounceTime, throttle } from "rxjs/operators";
import { Constants, Key, State, Action} from "./types";
import { initialState, InputEvent, reduceState, TickEvent } from "./state";
import { updateView } from "./view";

/**
 * This is the function called on page load. Your main game loop
 * should be called here.
 */
export function main() {
  /** User input */

  const key$ = fromEvent<KeyboardEvent>(document, "keypress");

  const fromKey = (keyCode: Key) =>
    key$.pipe(filter(({ code }) => code === keyCode));

  const left$ = fromKey("KeyA").pipe(map(_ => new InputEvent("left")));
  const right$ = fromKey("KeyD").pipe(map(_ => new InputEvent("right")));
  const down$ = fromKey("KeyS").pipe(map(_ => new InputEvent("down")));

  /** Determines the rate of time steps */
  const tick$ = interval(Constants.TICK_RATE_MS).pipe(map(_ => new TickEvent()));

  /** Observables */
  const keypress$ = merge(left$, right$, down$).pipe(throttle(() => timer(Constants.TICK_RATE_MS * 0.5)));
  const action$: Observable<Action> = merge(tick$, keypress$);
  const state$: Observable<State> = action$.pipe(scan(reduceState, initialState), tap(console.log));
  const subscription: Subscription = state$.subscribe(updateView(()=>subscription.unsubscribe()));
}

// The following simply runs your main function on window load.  Make sure to leave it in place.
if (typeof window !== "undefined") {
  window.onload = () => {
    main();
  };
}
