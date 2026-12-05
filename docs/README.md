# Design documentation

These pages describe the design ideas behind stateful DOM elements, including `ElementInternals` and `CustomStateSet`. They are not a description of the code in `src/`, and parts of them, notably [API Reference/CustomStateSet.md](<API Reference/CustomStateSet.md>) and the `ElementInternals` material in [Core Concepts](<Core Concepts.md>), are not implemented.

What the library does today is documented in the [README](../README.md): a `StatefulElement` custom element (`div is="stateful-element"`) with `setState`, `getState`, `mergeState`, `groupState`, `updateGroupState`, `watchState`, `addState`, `hasState`, `removeState` and `resetState`, and no DOM updates when state changes.
