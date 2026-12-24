/** Shows `this` in a text as code. */
export function Text({ children }: { children: string }) {
  return children.split("`").map((piece, i) =>
    i % 2 ? (
      <code
        key={i}
        className="bg-muted px-1 py-0.5 text-[0.9em] text-foreground"
      >
        {piece}
      </code>
    ) : (
      piece
    )
  )
}
