import { useRef, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import ZoomInIcon from '@mui/icons-material/ZoomIn'
import CloseIcon from '@mui/icons-material/Close'
import DescriptionIcon from '@mui/icons-material/Description'
import EditNoteIcon from '@mui/icons-material/EditNote'
import { processAnswerFile } from '../utils/attachmentStorage'

export default function PaperAnswerUploader({
  questionLabel = '',
  attachments = [],
  onAttachmentsChange,
  workingText = '',
  onWorkingTextChange,
  showWorkingInput = true,
  defaultExpandedWorking = false,
  compact = false,
}) {
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const [uploadError, setUploadError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [previewItem, setPreviewItem] = useState(null)
  const [workingOpen, setWorkingOpen] = useState(
    defaultExpandedWorking || Boolean(workingText?.trim())
  )

  const handleFilesSelected = async (event) => {
    const files = Array.from(event.target.files || [])
    event.target.value = ''
    if (!files.length) return

    setUploadError('')
    setUploading(true)
    try {
      const processed = []
      for (const file of files) {
        const item = await processAnswerFile(file)
        processed.push(item)
      }
      onAttachmentsChange?.([...attachments, ...processed])
    } catch (err) {
      setUploadError(err?.message || 'ගොනුව උඩුගත කිරීමේදී දෝෂයක් ඇති විය.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = (attachmentId) => {
    onAttachmentsChange?.(attachments.filter((item) => item.id !== attachmentId))
  }

  return (
    <Box
      sx={{
        mt: compact ? 1.5 : 2,
        p: compact ? 1.5 : 2,
        borderRadius: 2,
        backgroundColor: '#f8fafc',
        border: '1px dashed',
        borderColor: attachments.length > 0 ? 'primary.main' : 'divider',
      }}
    >
      <Box className="flex flex-wrap items-center justify-between gap-2">
        <Box className="flex items-center gap-1.5 flex-wrap">
          <Typography
            variant="caption"
            sx={{ fontWeight: 'bold', color: '#334155', display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            📝 පියවර සහ ලිඛිත පිළිතුරු පත්‍රය {questionLabel ? `(${questionLabel})` : ''}
          </Typography>
          {attachments.length > 0 && (
            <Chip
              label={`පිටු ${attachments.length}`}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ height: 20, fontSize: '11px' }}
            />
          )}
        </Box>

        <Box className="flex flex-wrap gap-1.5">
          {showWorkingInput && onWorkingTextChange && (
            <Button
              size="small"
              variant={workingOpen ? 'contained' : 'text'}
              color="secondary"
              startIcon={<EditNoteIcon fontSize="small" />}
              onClick={() => setWorkingOpen((prev) => !prev)}
              sx={{ fontSize: '12px', py: 0.3 }}
            >
              {workingOpen ? 'පියවර සටහන සඟවන්න' : 'පියවර ලියන්න'}
            </Button>
          )}

          <Button
            size="small"
            variant="outlined"
            startIcon={<CloudUploadIcon fontSize="small" />}
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            sx={{ fontSize: '12px', py: 0.3, backgroundColor: 'white' }}
          >
            {uploading ? 'සැකසෙමින්...' : 'පත්‍රය උඩුගත කරන්න'}
          </Button>

          <Button
            size="small"
            variant="outlined"
            color="success"
            startIcon={<PhotoCameraIcon fontSize="small" />}
            onClick={() => cameraInputRef.current?.click()}
            disabled={uploading}
            sx={{ fontSize: '12px', py: 0.3, backgroundColor: 'white' }}
          >
            කැමරාව
          </Button>
        </Box>
      </Box>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        multiple
        hidden
        onChange={handleFilesSelected}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleFilesSelected}
      />

      {uploadError && (
        <Alert severity="error" sx={{ mt: 1, py: 0 }}>
          {uploadError}
        </Alert>
      )}

      {showWorkingInput && onWorkingTextChange && workingOpen && (
        <TextField
          label="විසඳුම් පියවර / ගණනය කිරීම් (Working Steps)"
          placeholder="කඩදාසියේ ඡායාරූපයට අමතරව හෝ ඒ වෙනුවට ඔබගේ විසඳුම් පියවර මෙහි ලිවිය හැක..."
          value={workingText}
          onChange={(e) => onWorkingTextChange(e.target.value)}
          fullWidth
          multiline
          minRows={3}
          size="small"
          sx={{ mt: 1.5, backgroundColor: 'white' }}
        />
      )}

      {attachments.length > 0 && (
        <Box className="flex flex-wrap gap-2 mt-2">
          {attachments.map((item, idx) => (
            <Paper
              key={item.id}
              elevation={1}
              sx={{
                position: 'relative',
                width: compact ? 84 : 108,
                borderRadius: 1.5,
                overflow: 'hidden',
                border: '1px solid #cbd5e1',
                backgroundColor: 'white',
              }}
            >
              {item.isImage ? (
                <Box
                  onClick={() => setPreviewItem(item)}
                  sx={{
                    cursor: 'pointer',
                    position: 'relative',
                    height: compact ? 64 : 80,
                    backgroundColor: '#e2e8f0',
                  }}
                >
                  <Box
                    component="img"
                    src={item.dataUrl}
                    alt={item.name}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 2,
                      right: 2,
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      borderRadius: '4px',
                      px: 0.4,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <ZoomInIcon sx={{ fontSize: 13 }} />
                  </Box>
                </Box>
              ) : (
                <Box
                  component="a"
                  href={item.dataUrl}
                  download={item.name}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: compact ? 64 : 80,
                    p: 1,
                    textDecoration: 'none',
                    color: 'primary.main',
                  }}
                >
                  <DescriptionIcon />
                  <Typography variant="caption" noWrap sx={{ maxWidth: '100%', fontSize: '10px' }}>
                    PDF
                  </Typography>
                </Box>
              )}

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 0.75,
                  py: 0.25,
                  borderTop: '1px solid #e2e8f0',
                }}
              >
                <Typography variant="caption" sx={{ fontSize: '10px', color: '#475569' }}>
                  පිටුව {idx + 1}
                </Typography>
                <Tooltip title="ඉවත් කරන්න">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleRemove(item.id)}
                    sx={{ p: 0.2 }}
                  >
                    <DeleteOutlineIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Tooltip>
              </Box>
            </Paper>
          ))}
        </Box>
      )}

      {!attachments.length && !compact && (
        <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#64748b' }}>
          💡 කඩදාසියක පියවර සහිතව පිළිතුර ලියා ඡායාරූපයක් ගෙන මෙම ප්‍රශ්නයට අමුණන්න (PNG, JPG, PDF).
        </Typography>
      )}

      <Dialog
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {previewItem?.name || 'උඩුගත කළ පිළිතුරු පත්‍රය'}
          </Typography>
          <IconButton onClick={() => setPreviewItem(null)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ textAlign: 'center', backgroundColor: '#f1f5f9' }}>
          {previewItem?.isImage && (
            <Box
              component="img"
              src={previewItem.dataUrl}
              alt={previewItem.name}
              sx={{ maxWidth: '100%', maxHeight: '75vh', borderRadius: 1 }}
            />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  )
}
