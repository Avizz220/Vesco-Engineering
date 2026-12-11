import { redirect } from 'next/navigation'

/** The project showcase was retired; old links land on the home page. */
export default function ProjectsPage() {
  redirect('/')
}
