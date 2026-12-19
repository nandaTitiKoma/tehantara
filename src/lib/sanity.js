import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '4bxnnjz8',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-03-01',
})

const builder = createImageUrlBuilder(client)

const emptyImage = {
  url: () => '',
  width: () => emptyImage,
  height: () => emptyImage,
  fit: () => emptyImage,
}

export function urlFor(source) {
  const hasAsset =
    typeof source === 'string' ||
    Boolean(
      source?.asset?._ref ||
        source?.asset?._id ||
        source?.asset?.url ||
        source?._ref ||
        source?._id
    )
  if (!hasAsset) {
    return emptyImage
  }
  return builder.image(source)
}

export const getWhatsAppLink = (phoneNumber, customMessage) => {
  const num = (phoneNumber || '6282294242174').replace(/\D/g, '')
  const msg =
    customMessage ||
    'Halo PT Teknologi Handal Nusantara, saya ingin berkonsultasi mengenai solusi otomasi industri untuk perusahaan kami.'
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}

const FALLBACK_COMPANY_PROFILE_URL = '/assets/Company_Profile_PT_Teknologi_Handal_Nusantara.pdf'
const FALLBACK_COMPANY_PROFILE_FILENAME = 'Company_Profile_PT_Teknologi_Handal_Nusantara.pdf'

function formatFileSize(bytes) {
  if (!bytes || typeof bytes !== 'number' || bytes <= 0) return '1.0 MB'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const getCompanyProfileInfo = (company) => {
  const asset = company?.companyProfileFile?.asset
  const rawUrl = asset?.url || FALLBACK_COMPANY_PROFILE_URL
  const fileName = asset?.originalFilename || FALLBACK_COMPANY_PROFILE_FILENAME
  const isSanityAsset = Boolean(asset?.url)

  let downloadUrl = rawUrl
  if (isSanityAsset) {
    const separator = rawUrl.includes('?') ? '&' : '?'
    downloadUrl = `${rawUrl}${separator}dl=${encodeURIComponent(fileName)}`
  }

  return {
    viewUrl: rawUrl,
    downloadUrl,
    fileName,
    fileSizeLabel: formatFileSize(asset?.size),
    title: company?.companyProfileTitle || 'Company Profile PT Teknologi Handal Nusantara',
    subtitle:
      company?.companyProfileSubtitle ||
      'Profil lengkap, kapabilitas engineering, daftar produk & rekam jejak proyek otomasi industri.',
    buttonText: company?.companyProfileButtonText || 'Unduh Company Profile',
  }
}
