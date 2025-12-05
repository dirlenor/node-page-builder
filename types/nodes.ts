/**
 * Node System Type Definitions
 * 
 * This file defines the core types for the node-based page builder.
 * Each PageNode represents one section of a web page.
 * A complete page is simply an array of PageNode objects.
 */

export type NodeType = "hero" | "features" | "pricing" | "testimonials";

export interface PageNode {
  id: string;
  type: NodeType;
  name?: string;                   // user-defined name for the section
  templateId: string;              // refers to a template from /templates
  overrides?: Record<string, any>; // props that override template props
  animationId?: string;            // optional, will map to animation presets later
}
