# Images

Place your images here:

- `profile.jpg` — Your profile photo (recommended: 500×500px, square crop)
  Then in About.tsx, replace the placeholder div with:
  ```tsx
  import Image from "next/image";
  <Image src="/images/profile.jpg" alt="Manhanief" fill className="object-cover rounded-2xl" />
  ```

- `project-waste-ai.png` — Screenshot for Waste AI Detector project
- `project-tsight.png` — Screenshot for TSight project  
- `project-it-portal.png` — Screenshot for IT Portal project
