import HeroAbout from '@/components/about/hero-about'
import Mission from '@/components/about/mission'
import Stats from '@/components/about/stats'
import Story from '@/components/about/story'
import Team from '@/components/about/team'
import Values from '@/components/about/values'

const About = () => {
  return (
    <div>
        <HeroAbout />
        <Story />
        <Mission />
        <Values />
        <Stats />
        <Team />
    </div>
  )
}

export default About