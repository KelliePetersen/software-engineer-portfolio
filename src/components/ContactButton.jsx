import MessageSquareIcon from './icons/MessageSquareIcon'
import { navigateOnClick } from '../hooks/usePage'

function ContactButton({ navigate }) {
  return (
    <a
      className="contact-btn"
      href="/contact"
      onClick={navigateOnClick(navigate, 'contact')}
      data-page-focus
      data-magnetic="0.12"
      data-magnetic-reach="50"
    >
      <MessageSquareIcon />
      <span>Contact Me</span>
    </a>
  )
}

export default ContactButton
