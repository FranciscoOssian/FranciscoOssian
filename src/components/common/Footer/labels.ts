// nome acessível dos ícones de contato
export const labelFor = (href: string) =>
  href.includes('github')
    ? 'GitHub'
    : href.includes('linkedin')
      ? 'LinkedIn'
      : href.startsWith('mailto:')
        ? 'E-mail'
        : 'WhatsApp';
