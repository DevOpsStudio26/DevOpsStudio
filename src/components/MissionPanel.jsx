import logo from '../assets/devops_studio_logo.jpg'

// The square beside "Our Mission" on the About page: the studio's Magnolia State logo inside the
// site's gradient outline.
export default function MissionPanel() {
  return (
    <div className="rounded-3xl bg-linear-135 from-brand via-violet to-pink-500 p-px card-shadow">
      <div className="theme-dark relative aspect-square overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#07070d]">
        <img
          src={logo}
          alt="DevOps Studio logo: an outline of Mississippi with a magnolia flower, ringed by “DevOps Studio · The Magnolia State”"
          className="size-full object-cover"
        />
      </div>
    </div>
  )
}
