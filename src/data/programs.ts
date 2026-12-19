// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'Rushcreek Watershed Conservation.',
    description:
      'Assist Lake of the Four Seasons with restoration to conserve the watershed’s natural resources.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
