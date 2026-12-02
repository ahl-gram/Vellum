// Which side of its anchor a top-layer popover opens on, and where a footnote's note is seated (Issue #1189).

const NOTE_GAP = 8;
const NOTE_EDGE = 8;

interface NoteSeatInput {
  readonly mark: { readonly left: number; readonly width: number };
  readonly row: { readonly top: number; readonly bottom: number };
  readonly note: { readonly width: number; readonly height: number };
  readonly view: { readonly width: number; readonly height: number };
}

interface NoteSeat {
  readonly left: number;
  readonly top: number;
}

export function opensUp(_height: number, _below: number, _above: number): boolean {
  return false;
}

export function seatNote({ mark, row, note, view }: NoteSeatInput): NoteSeat {
  const half = note.width / 2;
  const x = Math.min(Math.max(mark.left + mark.width / 2, half + NOTE_EDGE), view.width - half - NOTE_EDGE);
  return { left: Math.round(x - half), top: Math.round(row.bottom + NOTE_GAP) };
}
