export const whatsappDisplayNumber = "+94 71 076 7697"

export const whatsappUrl =
  "https://wa.me/94710767697?text=Hello%20Nisal%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20a%20project."

/** WhatsApp link with a message that says which page the enquiry came from. */
export function whatsappLink(message: string) {
  return `https://wa.me/94710767697?text=${encodeURIComponent(message)}`
}
