import { Container, Grid, Typography, Link, Box } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <Box className="bg-gray-900 text-white mt-20" component="footer">
      <Container maxWidth="lg" className="py-12">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              OL Ready
            </Typography>
            <Typography variant="body2" className="text-gray-400 mb-4">
              ඔ/ව සිසුන් විභාගය සඳහා සම්පූර්ණ සූදානම් වේදිකාව
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              විෂයන්
            </Typography>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white">සිංහල</Link></li>
              <li><Link href="#" className="hover:text-white">ඉංග්‍රීසි</Link></li>
              <li><Link href="#" className="hover:text-white">ගණිතය</Link></li>
              <li><Link href="#" className="hover:text-white">විද්‍යාව</Link></li>
            </ul>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              සම්බන්ධතා
            </Typography>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white">පිටු ගැන</Link></li>
              <li><Link href="#" className="hover:text-white">සම්බන්ධතා</Link></li>
              <li><Link href="#" className="hover:text-white">ප්‍රතිපත්ති</Link></li>
            </ul>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              අනුගමනය කරන්න
            </Typography>
            <div className="flex gap-3">
              <FacebookIcon className="cursor-pointer hover:text-blue-500" />
              <TwitterIcon className="cursor-pointer hover:text-blue-400" />
              <InstagramIcon className="cursor-pointer hover:text-pink-500" />
            </div>
          </Grid>
        </Grid>

        <Box className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <Typography variant="body2">
            &copy; {currentYear} OL Ready. සියලුම අයිතීන් ආරක්ෂිත ඇත.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
