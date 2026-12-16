'use client';

import { useReducer } from 'react';
import type { SlideData } from '@/app/lib/types/slide';
import type { PlatformId } from '@/app/lib/types/platforms';

export type ToolKey = 'content' | 'style' | 'add' | 'layers' | 'ai';

export type EditorState = {
  slides: SlideData[];
  selectedIndex: number;
  zoom: number;
  activeTool: ToolKey;
  platformId: PlatformId;
};

export type EditorActions =
  | { type: 'SET_SLIDE'; index: number; data: SlideData }
  | { type: 'SET_SELECTED'; index: number }
  | { type: 'SET_ZOOM'; zoom: number }
  | { type: 'SET_TOOL'; tool: ToolKey }
  | { type: 'SET_PLATFORM'; platform: PlatformId }
  | { type: 'ADD_SLIDE'; after?: number }
  | { type: 'DELETE_SLIDE'; index: number }
  | { type: 'REORDER_SLIDES'; from: number; to: number }
  | { type: 'LOAD_TEMPLATE'; slides: SlideData[] };

function editorReducer(state: EditorState, action: EditorActions): EditorState {
  switch (action.type) {
    case 'SET_SLIDE':
      return {
        ...state,
        slides: state.slides.map((s, i) => (i === action.index ? action.data : s)),
      };
    case 'SET_SELECTED':
      return { ...state, selectedIndex: Math.max(0, Math.min(action.index, state.slides.length - 1)) };
    case 'SET_ZOOM':
      return { ...state, zoom: Math.max(0.6, Math.min(1.3, action.zoom)) };
    case 'SET_TOOL':
      return { ...state, activeTool: action.tool };
    case 'SET_PLATFORM':
      return { ...state, platformId: action.platform };
    case 'ADD_SLIDE': {
      const newSlides = [...state.slides];
      const insertAt = action.after !== undefined ? action.after + 1 : newSlides.length;
      newSlides.splice(insertAt, 0, {
        label: '',
        tag: '',
        title: '',
        body: '',
        bg: '#ffffff',
        fg: '#000000',
        ac: '#000000',
      });
      return { ...state, slides: newSlides };
    }
    case 'DELETE_SLIDE':
      if (state.slides.length <= 1) return state;
      const filtered = state.slides.filter((_, i) => i !== action.index);
      return {
        ...state,
        slides: filtered,
        selectedIndex: Math.min(state.selectedIndex, filtered.length - 1),
      };
    case 'REORDER_SLIDES': {
      const reordered = [...state.slides];
      const [moved] = reordered.splice(action.from, 1);
      reordered.splice(action.to, 0, moved);
      return { ...state, slides: reordered };
    }
    case 'LOAD_TEMPLATE':
      return {
        ...state,
        slides: action.slides,
        selectedIndex: 0,
      };
    default:
      return state;
  }
}

export function useEditor(initialSlides: SlideData[], initialPlatform: PlatformId = 'instagram_feed_portrait') {
  const [state, dispatch] = useReducer(editorReducer, {
    slides: initialSlides,
    selectedIndex: 0,
    zoom: 1,
    activeTool: 'content',
    platformId: initialPlatform,
  });

  return {
    state,
    dispatch,
    // Convenience accessors
    currentSlide: state.slides[state.selectedIndex],
    patchSlide: (key: keyof SlideData, value: SlideData[keyof SlideData]) => {
      const updated = { ...state.slides[state.selectedIndex], [key]: value };
      dispatch({ type: 'SET_SLIDE', index: state.selectedIndex, data: updated });
    },
  };
}
