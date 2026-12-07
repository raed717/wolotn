/**
 * Validated categorical palette derived from the logo (checked with the dataviz
 * validator on #F4F4F6 and #FFFFFF surfaces): slot 1 violet, slot 2 orange.
 * Assigned in this fixed order, never cycled. Kept out of the client chart module
 * so server components receive the real values, not a client reference.
 */
export const CHART_COLORS = ["#8442BC", "#ED630A"] as const;
