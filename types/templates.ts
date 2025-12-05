/**
 * Template System Type Definitions
 * 
 * Generic template interface that can be used for any section type.
 * Templates provide preset props for section components.
 */

export interface SectionTemplate<Props = any> {
    id: string;         // e.g. "hero.default", "hero.darkGradient"
    name: string;       // human-readable name
    description?: string;
    props: Props;       // props for that section component
}
