import '../src/StatefulElement.js';

describe('StatefulElement', () => {
  let element;

  beforeEach(() => {
    element = document.createElement('div', { is: 'stateful-element' });
    document.body.appendChild(element);
  });

  afterEach(() => {
    element.remove();
  });

  test('initializes with an empty state', () => {
    expect(element.getState()).toEqual({});
  });

  test('sets and gets state', () => {
    element.setState({ key: 'value' });
    expect(element.getState()).toEqual({ key: 'value' });
  });

  test('merges state', () => {
    element.setState({ firstKey: 'firstValue' });
    element.mergeState({ secondKey: 'secondValue' });
    expect(element.getState()).toEqual({ firstKey: 'firstValue', secondKey: 'secondValue' });
  });

  test('adds and removes state', () => {
    element.addState('newKey', 'newValue');
    expect(element.getState()).toHaveProperty('newKey', 'newValue');
    element.removeState('newKey');
    expect(element.getState()).not.toHaveProperty('newKey');
  });

  test('notifies watchers when setState runs', () => {
    const listener = jest.fn();
    element.watchState(listener);
    element.setState({ eventKey: 'eventValue' });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { state: { eventKey: 'eventValue' } } }),
    );
  });
});
