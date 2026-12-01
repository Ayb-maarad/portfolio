import type { ReactElement } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { Project } from "./ProjectsSection";

export default function ProjectPreview({ project, children }: { project: Project; children: ReactElement }) {
  const summary = project.description.split(/(?<=\.)\s+/, 1)[0];
  return (
    <Tooltip.Root delayDuration={180}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="project-preview-tip" side="top" sideOffset={8} collisionPadding={10}>
          <strong>{project.category}</strong>
          <span>{summary}</span>
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
