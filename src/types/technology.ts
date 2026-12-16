export interface Technology {
  name: string;
  icon: string;
  /** El icono es un logotipo con texto y necesita más ancho. */
  wordmark?: boolean;
  comfortable?: boolean;
}

export interface TechnologyArea {
  area: string;
  tools: Technology[];
}
