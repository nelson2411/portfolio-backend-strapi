import type { Attribute, Schema } from '@strapi/strapi';

export interface SharedSkill extends Schema.Component {
  collectionName: 'components_shared_skills';
  info: {
    displayName: 'skill';
  };
  attributes: {
    level: Attribute.Enumeration<['Beginner', 'Intermediate', 'Advanced']>;
    name: Attribute.String;
  };
}

export interface SharedTech extends Schema.Component {
  collectionName: 'components_shared_teches';
  info: {
    description: '';
    displayName: 'tech';
  };
  attributes: {
    level: Attribute.Enumeration<['Beginner', 'Intermediate', 'Advance']>;
    name: Attribute.String;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'shared.skill': SharedSkill;
      'shared.tech': SharedTech;
    }
  }
}
