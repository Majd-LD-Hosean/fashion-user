// react & next
import Link from 'next/link'
// rsuite
import { IconButton, Whisper, Popover } from 'rsuite'
// types
import { ThemeColors } from '@/types'
import { IconType } from 'react-icons'
// other
import { cn } from '@/utilities/functions'

type IconCellProps = {
  className?: string
  theme?: ThemeColors
  title?: string
  href?: string
  icon: IconType
  [key: string]: any
}

const getThemeClasses = (theme: ThemeColors) => {
  const themes = {
    primary: 'text-primary-500 hover:bg-primary-100 hover:text-primary-600!',
    danger: 'text-danger-500 hover:bg-danger-100 hover:text-danger-600!',
    success: 'text-success-500 hover:bg-success-100 hover:text-success-600!',
    semiDark: 'text-semiDark hover:bg-semiDark/20 hover:text-semiDark!',
    transparent: '',
    gradient: '',
    dark: '',
    warning: '',
    secondary: '',
  }

  return theme in themes ? themes[theme] : themes.primary
}

function IconCell({
  className,
  theme = 'primary',
  icon: Icon,
  title,
  href,
  ...props
}: IconCellProps) {
  const button = (
    <IconButton
      circle
      className={cn(
        'flex w-full items-center justify-center rounded-full !p-1 sm:text-xl',
        getThemeClasses(theme),
        className,
      )}
      aria-label={title}
      {...props}
    >
      <Icon />
    </IconButton>
  )

  const wrappedButton = title ? (
    <Whisper
      placement="top"
      trigger="hover"
      speaker={
        <Popover className="px-3 py-2 !shadow-sm" arrow={false}>
          {title}
        </Popover>
      }
    >
      {button}
    </Whisper>
  ) : (
    button
  )

  return href ? (
    <Link href={href} legacyBehavior>
      <a>{wrappedButton}</a>
    </Link>
  ) : (
    wrappedButton
  )
}

export default IconCell
