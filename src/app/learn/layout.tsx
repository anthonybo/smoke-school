import { TutorialProvider } from "@/features/tutorial/tutorial-context";

/** Kept mounted across step URLs, so answers and completion survive navigation. */
export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  // The skip link's target. Next keeps up to three earlier steps mounted but hidden, so the id lives
  // here, once, rather than on each step's <main> (duplicate ids made the skip link luck-dependent).
  return (
    <TutorialProvider>
      <div id="main" tabIndex={-1}>
        {children}
      </div>
    </TutorialProvider>
  );
}
