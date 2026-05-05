import { IconType } from 'react-icons'
import { AiOutlineQrcode } from 'react-icons/ai'
import { BiListUl, BiHomeAlt } from 'react-icons/bi'
import { BsBook, BsLayoutTextWindowReverse } from 'react-icons/bs'
import { IoNewspaperOutline } from 'react-icons/io5'
import { MdOutlineLocalOffer, MdOutlineNotificationsActive } from 'react-icons/md'
import {
  PiCalculatorLight,
  PiListChecks,
  PiUserCircleDuotone,
} from 'react-icons/pi'
import { TbNews, TbTemplate, TbUsers } from 'react-icons/tb'
const iconComponents: Record<string, IconType> = {
  BsBook: BsBook,
  TbTemplate: TbTemplate,
  PiUserCircleDuotone: PiUserCircleDuotone,
  TbUsers: TbUsers,
  AiOutlineQrcode: AiOutlineQrcode,
  PiListChecks: PiListChecks,
  MdOutlineNotificationsActive: MdOutlineNotificationsActive,
  PiCalculatorLight: PiCalculatorLight,
  TbNews: TbNews,
  MdOutlineLocalOffer: MdOutlineLocalOffer,
  // Add other icon components here if needed
}

// Function to get the icon component based on the icon type/name
const GetIconComponent = (iconType: string): IconType => {
  // Check if the icon type exists in the mapping, otherwise return a default icon
  return iconComponents[iconType] || BsBook // You can change BsBook to your default icon component
}

export default GetIconComponent
