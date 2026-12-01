import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Popover from '@mui/material/Popover'
import type { SxProps, Theme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { memo, useCallback, useId, useMemo, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { NotificationBellIcon } from './NavbarIcons'
import type { NavNotificationItem } from './types'

export interface NavbarNotificationsProps {
  /** List of learner notifications displayed when the user is signed in */
  notifications?: readonly NavNotificationItem[]
}

const EMPTY_NOTIFICATIONS: readonly NavNotificationItem[] = []

const BELL_BTN_SX: SxProps<Theme> = {
  width: 38,
  height: 38,
}

const POPOVER_ANCHOR_ORIGIN = {
  vertical: 'bottom',
  horizontal: 'right',
} as const

const POPOVER_TRANSFORM_ORIGIN = {
  vertical: 'top',
  horizontal: 'right',
} as const

const POPOVER_PAPER_SLOT = {
  sx: {
    mt: 1,
    width: 'min(90dvw, 20rem)',
    borderRadius: 3,
    border: '1px solid',
    borderColor: 'divider',
    backgroundImage: 'none',
  },
} as const

const POPOVER_HEADER_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 1,
  px: 2,
  py: 1.5,
}

const POPOVER_TITLE_SX: SxProps<Theme> = {
  fontFamily: 'var(--edunexus-font-heading, "Sora", system-ui, sans-serif)',
  fontWeight: 700,
  fontSize: '0.95rem',
}

const POPOVER_BODY_SX: SxProps<Theme> = {
  px: 2,
  py: 2,
}

const POPOVER_DESC_SX: SxProps<Theme> = {
  fontSize: '0.84rem',
  color: 'text.secondary',
  lineHeight: 1.5,
}

const POPOVER_LIST_SX: SxProps<Theme> = {
  py: 0.5,
  maxHeight: '18rem',
  overflowY: 'auto',
}

const POPOVER_ITEM_SX: SxProps<Theme> = {
  px: 2,
  py: 1,
  alignItems: 'flex-start',
}

/**
 * Logged-in Material UI Notification button + Popover (rendered only when authenticated).
 */
export const NavbarNotifications = memo(function NavbarNotifications({
  notifications = EMPTY_NOTIFICATIONS,
}: NavbarNotificationsProps) {
  const popoverId = `${useId()}-notifications-popover`
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  const open = anchorEl !== null
  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread !== false).length,
    [notifications],
  )

  const tooltipTitle = unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'

  const handleOpen = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const trigger = event.currentTarget
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    setAnchorEl(trigger)
  }, [])

  const handleClose = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    setAnchorEl(null)
  }, [])

  const handleExited = useCallback(() => {
    requestAnimationFrame(() => {
      const button = buttonRef.current
      if (button && button.offsetParent !== null) {
        button.focus()
      }
    })
  }, [])

  const popoverSlotProps = useMemo(
    () => ({
      paper: POPOVER_PAPER_SLOT,
      transition: {
        onExited: handleExited,
      },
    }),
    [handleExited],
  )

  return (
    <>
      <Tooltip title={tooltipTitle} placement="bottom-end">
        <IconButton
          ref={buttonRef}
          type="button"
          onClick={handleOpen}
          aria-label={tooltipTitle}
          aria-expanded={open}
          aria-controls={open ? popoverId : undefined}
          size="small"
          className="edunexus-mui-btn-icon"
          sx={BELL_BTN_SX}
        >
          <Badge color="primary" badgeContent={unreadCount} max={99}>
            <NotificationBellIcon active={unreadCount > 0} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Popover
        id={popoverId}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={POPOVER_ANCHOR_ORIGIN}
        transformOrigin={POPOVER_TRANSFORM_ORIGIN}
        disableRestoreFocus
        slotProps={popoverSlotProps}
      >
        <Box sx={POPOVER_HEADER_SX}>
          <Typography component="span" sx={POPOVER_TITLE_SX}>
            Notifications
          </Typography>
          <Chip size="small" variant="outlined" color="primary" label={`${unreadCount} unread`} />
        </Box>
        <Divider />

        {notifications.length > 0 ? (
          <List sx={POPOVER_LIST_SX}>
            {notifications.map((item) => (
              <ListItem key={item.id} divider sx={POPOVER_ITEM_SX}>
                <ListItemText
                  primary={item.title}
                  secondary={`${item.body} • ${item.timeLabel}`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Box sx={POPOVER_BODY_SX}>
            <Typography sx={POPOVER_DESC_SX}>
              You&apos;re all caught up! New course updates and practice reminders will appear here.
            </Typography>
          </Box>
        )}
      </Popover>
    </>
  )
})

export default NavbarNotifications
