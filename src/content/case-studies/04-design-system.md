---
title: "Atlas Design System"
tagline: "A unified design language across 6 product teams"
year: "2023"
role: "Systems Designer"
client: "Atlas Software"
tags: ["Design Systems", "Figma", "Documentation"]
coverColor: "#fde68a"
order: 4
---

## Overview

Atlas had 6 product teams, 3 design tools in use, and zero shared components. Every team was solving the same problems independently. Buttons had 11 different border radii across the product suite. We were hired to fix that.

## The Problem

Inconsistency at scale isn't just a visual problem — it's a trust problem. Users moving between Atlas products felt disoriented. Engineers were rebuilding the same components over and over. Design reviews were consumed by nitpicks about spacing and color instead of product decisions.

## Process

Six months of foundational work: a full audit of every UI pattern in production, interviews with all 6 design leads, an engineering constraints workshop, and a governance model before we wrote a single component.

The audit found 340 unique UI patterns that could be consolidated to 47.

## The Solution

A token-based design system with three layers: primitive tokens (raw values), semantic tokens (purpose-mapped), and component tokens (component-specific). This structure means you can retheme the entire product by changing 12 primitive values.

Delivered as a Figma library with 200+ components, a coded React component library with Storybook documentation, and a governance process so teams can contribute back without breaking things.

## Results

- Design review time reduced by 60%
- New feature UI delivery 3x faster than before
- System adopted by all 6 teams within 4 months
