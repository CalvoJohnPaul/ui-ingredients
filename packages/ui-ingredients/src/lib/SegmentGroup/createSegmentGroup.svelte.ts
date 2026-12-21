import {
  type CreateRadioGroupProps,
  type CreateRadioGroupReturn,
  createRadioGroup,
} from '../RadioGroup/createRadioGroup.svelte.js';
import type {Accessor} from '../types.js';
import {parts} from './SegmentGroup.anatomy.js';

export interface CreateSegmentGroupProps extends CreateRadioGroupProps {}

export interface CreateSegmentGroupReturn extends CreateRadioGroupReturn {}

export function createSegmentGroup(
  props: Accessor<CreateSegmentGroupProps>,
): Accessor<CreateSegmentGroupReturn> {
  const radioGroup = createRadioGroup(props);

  return () => {
    const api = radioGroup();

    return {
      ...api,
      getIndicatorProps() {
        return {
          ...api.getIndicatorProps(),
          ...parts.indicator.attrs,
        };
      },
      getItemControlProps(props) {
        return {
          ...api.getItemControlProps(props),
          ...parts.itemControl.attrs,
        };
      },
      getItemProps(props) {
        return {
          ...api.getItemProps(props),
          ...parts.item.attrs,
        };
      },
      getItemTextProps(props) {
        return {
          ...api.getItemTextProps(props),
          ...parts.itemText.attrs,
        };
      },
      getLabelProps() {
        return {
          ...api.getLabelProps(),
          ...parts.label.attrs,
        };
      },
      getRootProps() {
        return {
          ...api.getRootProps(),
          ...parts.root.attrs,
        };
      },
    };
  };
}
