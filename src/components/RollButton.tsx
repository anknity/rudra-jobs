import type { MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from './Icons'

type ButtonVariant = 'dark' | 'primary' | 'outline' | 'outline-light' | 'wa'
type ButtonSize = 'sm' | 'md' | 'lg'

interface CommonProps {
  label: string
  hoverLabel?: string
  variant?: ButtonVariant
  size?: ButtonSize
  withIcon?: boolean
  fullWidth?: boolean
  className?: string
}

interface RouterLinkProps extends CommonProps {
  to: string
  href?: never
  onClick?: MouseEventHandler<HTMLAnchorElement>
  target?: never
  rel?: never
  type?: never
}

interface AnchorProps extends CommonProps {
  href: string
  to?: never
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  type?: never
}

interface NativeButtonProps extends CommonProps {
  href?: never
  to?: never
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export type RollButtonProps = RouterLinkProps | AnchorProps | NativeButtonProps

export function RollButton(props: RollButtonProps) {
  const {
    label,
    hoverLabel = label,
    variant = 'dark',
    size = 'md',
    withIcon = true,
    fullWidth = false,
    className = '',
  } = props

  const variantClass = variant === 'wa' ? 'btn-wa' : `btn--${variant}`
  const sizeClass = size === 'md' ? '' : `btn--${size}`
  const iconClass = withIcon ? '' : 'btn--no-icon'
  const fullClass = fullWidth ? 'btn--full' : ''
  const classes = ['btn', variantClass, sizeClass, iconClass, fullClass, className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="btn-label-roll">
        <span>{label}</span>
        <span aria-hidden="true">{hoverLabel}</span>
      </span>
      {withIcon && (
        <span className="btn-circle" aria-hidden="true">
          <ArrowRightIcon size={size === 'lg' ? 18 : 16} />
        </span>
      )}
    </>
  )

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    )
  }

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} className={classes}>
      {content}
    </button>
  )
}
