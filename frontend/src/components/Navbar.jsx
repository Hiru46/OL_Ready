import { AppBar, Toolbar, Button, Container, Menu, MenuItem, Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useStore } from '../store/store'

export default function Navbar() {
  const { user, setUser } = useStore()
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)
  const handleMobileMenuToggle = () => setMobileMenuOpen(!mobileMenuOpen)

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('authToken')
    navigate('/')
    handleMenuClose()
  }

  return (
    <AppBar position="sticky" className="gradient-primary shadow-md">
      <Container maxWidth="lg">
        <Toolbar className="flex justify-between">
          <Link to="/" className="flex items-center gap-2 no-underline text-white">
            <span className="text-2xl font-bold">📚 OL Ready</span>
          </Link>

          <div className="hidden md:flex gap-4">
            <Link to="/">
              <Button color="inherit" className="hover:bg-blue-700">
                මුල් පිටුව
              </Button>
            </Link>
            <Link to="/past-papers">
              <Button color="inherit" className="hover:bg-blue-700">
                අතීත පරීක්ෂා
              </Button>
            </Link>
            <Link to="/learn">
              <Button color="inherit" className="hover:bg-blue-700">
                📚 ඉගෙනීම
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button color="inherit" className="hover:bg-blue-700">
                පුටුව විශ්ලේෂණ
              </Button>
            </Link>

            {user ? (
              <>
                <Button
                  color="inherit"
                  onClick={handleMenuOpen}
                  className="hover:bg-blue-700"
                >
                  {user.name}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={() => navigate('/dashboard')}>
                    පැතිකඩ
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    ඉවත්වෙන්න
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button color="inherit" onClick={() => navigate('/login')}>
                  ඇතුල්වෙන්න
                </Button>
                <Button
                  variant="contained"
                  className="bg-white text-primary hover:bg-gray-100"
                  onClick={() => navigate('/register')}
                >
                  ලියාපදිංචි වන්න
                </Button>
              </>
            )}
          </div>

          <Button
            color="inherit"
            onClick={handleMobileMenuToggle}
            className="md:hidden"
          >
            <MenuIcon />
          </Button>
        </Toolbar>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <Box className="md:hidden pb-4 flex flex-col gap-2 border-t border-white/20 pt-2">
            <Button
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start' }}
              onClick={() => {
                navigate('/')
                setMobileMenuOpen(false)
              }}
            >
              මුල් පිටුව
            </Button>
            <Button
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start' }}
              onClick={() => {
                navigate('/past-papers')
                setMobileMenuOpen(false)
              }}
            >
              අතීත පරීක්ෂා
            </Button>
            <Button
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start', fontWeight: 'bold' }}
              onClick={() => {
                navigate('/learn')
                setMobileMenuOpen(false)
              }}
            >
              📚 ඉගෙනීමේ ද්‍රව්‍ය (Short Notes)
            </Button>
            <Button
              color="inherit"
              fullWidth
              sx={{ justifyContent: 'flex-start' }}
              onClick={() => {
                navigate('/dashboard')
                setMobileMenuOpen(false)
              }}
            >
              පුටුව විශ්ලේෂණ
            </Button>
          </Box>
        )}
      </Container>
    </AppBar>
  )
}
