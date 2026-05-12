import {
  ColorOptions,
  WritingStyleOptions,
  WritingStylePreset,
} from './typings/types';

type WritingStyleResolvedOptions = Partial<ColorOptions> & {
  drawingWidth?: number;
  strokeWidth?: number;
  outlineWidth?: number;
};

const WRITING_STYLE_PRESETS: Record<WritingStylePreset, WritingStyleResolvedOptions> = {
  default: {},
  hardPenStandard: {
    strokeColor: '#2F2F2F',
    radicalColor: '#4A4A4A',
    highlightColor: '#5C86FF',
    outlineColor: '#C9CED6',
    drawingColor: '#1F1F1F',
    highlightCompleteColor: '#5C86FF',
    drawingWidth: 5,
    strokeWidth: 2,
    outlineWidth: 2,
  },
  hardPenElegant: {
    strokeColor: '#3A2F2A',
    radicalColor: '#70584C',
    highlightColor: '#7A8CFF',
    outlineColor: '#D7CEC8',
    drawingColor: '#2A211D',
    highlightCompleteColor: '#7A8CFF',
    drawingWidth: 4,
    strokeWidth: 2,
    outlineWidth: 1.5,
  },
  hardPenKids: {
    strokeColor: '#4B5563',
    radicalColor: '#2563EB',
    highlightColor: '#F59E0B',
    outlineColor: '#D1D5DB',
    drawingColor: '#111827',
    highlightCompleteColor: '#F59E0B',
    drawingWidth: 6,
    strokeWidth: 2.5,
    outlineWidth: 2.5,
  },
};

const isWritingStyleOptions = (
  writingStyle: WritingStylePreset | WritingStyleOptions,
): writingStyle is WritingStyleOptions => typeof writingStyle === 'object';

export const resolveWritingStyle = (
  writingStyle: WritingStylePreset | WritingStyleOptions,
): WritingStyleResolvedOptions => {
  const styleOptions = isWritingStyleOptions(writingStyle)
    ? writingStyle
    : { preset: writingStyle };
  const preset = styleOptions.preset || 'default';

  return {
    ...WRITING_STYLE_PRESETS[preset],
    ...styleOptions,
  };
};
