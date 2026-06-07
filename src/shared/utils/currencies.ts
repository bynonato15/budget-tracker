export interface CurrencyConfig {
  code: string;
  locale: string;
  name: string;
  symbol: string;
  flag: string;
  country: string;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'AED', locale: 'ar-AE', name: 'UAE Dirham',           symbol: 'د.إ', flag: '🇦🇪', country: 'UAE'           },
  { code: 'AUD', locale: 'en-AU', name: 'Australian Dollar',    symbol: 'A$',  flag: '🇦🇺', country: 'Australia'     },
  { code: 'BDT', locale: 'bn-BD', name: 'Bangladeshi Taka',     symbol: '৳',   flag: '🇧🇩', country: 'Bangladesh'    },
  { code: 'BRL', locale: 'pt-BR', name: 'Brazilian Real',       symbol: 'R$',  flag: '🇧🇷', country: 'Brazil'        },
  { code: 'CAD', locale: 'en-CA', name: 'Canadian Dollar',      symbol: 'C$',  flag: '🇨🇦', country: 'Canada'        },
  { code: 'CHF', locale: 'de-CH', name: 'Swiss Franc',          symbol: 'Fr',  flag: '🇨🇭', country: 'Switzerland'   },
  { code: 'CNY', locale: 'zh-CN', name: 'Chinese Yuan',         symbol: '¥',   flag: '🇨🇳', country: 'China'         },
  { code: 'DKK', locale: 'da-DK', name: 'Danish Krone',         symbol: 'kr',  flag: '🇩🇰', country: 'Denmark'       },
  { code: 'EGP', locale: 'ar-EG', name: 'Egyptian Pound',       symbol: 'E£',  flag: '🇪🇬', country: 'Egypt'         },
  { code: 'EUR', locale: 'de-DE', name: 'Euro',                 symbol: '€',   flag: '🇪🇺', country: 'Europe'        },
  { code: 'GBP', locale: 'en-GB', name: 'British Pound',        symbol: '£',   flag: '🇬🇧', country: 'United Kingdom'},
  { code: 'GHS', locale: 'en-GH', name: 'Ghanaian Cedi',        symbol: '₵',   flag: '🇬🇭', country: 'Ghana'         },
  { code: 'HKD', locale: 'zh-HK', name: 'Hong Kong Dollar',     symbol: 'HK$', flag: '🇭🇰', country: 'Hong Kong'     },
  { code: 'IDR', locale: 'id-ID', name: 'Indonesian Rupiah',    symbol: 'Rp',  flag: '🇮🇩', country: 'Indonesia'     },
  { code: 'ILS', locale: 'he-IL', name: 'Israeli Shekel',       symbol: '₪',   flag: '🇮🇱', country: 'Israel'        },
  { code: 'INR', locale: 'en-IN', name: 'Indian Rupee',         symbol: '₹',   flag: '🇮🇳', country: 'India'         },
  { code: 'JPY', locale: 'ja-JP', name: 'Japanese Yen',         symbol: '¥',   flag: '🇯🇵', country: 'Japan'         },
  { code: 'KES', locale: 'sw-KE', name: 'Kenyan Shilling',      symbol: 'KSh', flag: '🇰🇪', country: 'Kenya'         },
  { code: 'KRW', locale: 'ko-KR', name: 'South Korean Won',     symbol: '₩',   flag: '🇰🇷', country: 'South Korea'   },
  { code: 'KWD', locale: 'ar-KW', name: 'Kuwaiti Dinar',        symbol: 'د.ك', flag: '🇰🇼', country: 'Kuwait'        },
  { code: 'MXN', locale: 'es-MX', name: 'Mexican Peso',         symbol: 'MX$', flag: '🇲🇽', country: 'Mexico'        },
  { code: 'MYR', locale: 'ms-MY', name: 'Malaysian Ringgit',    symbol: 'RM',  flag: '🇲🇾', country: 'Malaysia'      },
  { code: 'NGN', locale: 'en-NG', name: 'Nigerian Naira',       symbol: '₦',   flag: '🇳🇬', country: 'Nigeria'       },
  { code: 'NOK', locale: 'nb-NO', name: 'Norwegian Krone',      symbol: 'kr',  flag: '🇳🇴', country: 'Norway'        },
  { code: 'NZD', locale: 'en-NZ', name: 'New Zealand Dollar',   symbol: 'NZ$', flag: '🇳🇿', country: 'New Zealand'   },
  { code: 'PHP', locale: 'en-PH', name: 'Philippine Peso',      symbol: '₱',   flag: '🇵🇭', country: 'Philippines'   },
  { code: 'PKR', locale: 'ur-PK', name: 'Pakistani Rupee',      symbol: '₨',   flag: '🇵🇰', country: 'Pakistan'      },
  { code: 'QAR', locale: 'ar-QA', name: 'Qatari Riyal',         symbol: '﷼',   flag: '🇶🇦', country: 'Qatar'         },
  { code: 'SAR', locale: 'ar-SA', name: 'Saudi Riyal',          symbol: '﷼',   flag: '🇸🇦', country: 'Saudi Arabia'  },
  { code: 'SEK', locale: 'sv-SE', name: 'Swedish Krona',        symbol: 'kr',  flag: '🇸🇪', country: 'Sweden'        },
  { code: 'SGD', locale: 'en-SG', name: 'Singapore Dollar',     symbol: 'S$',  flag: '🇸🇬', country: 'Singapore'     },
  { code: 'THB', locale: 'th-TH', name: 'Thai Baht',            symbol: '฿',   flag: '🇹🇭', country: 'Thailand'      },
  { code: 'TRY', locale: 'tr-TR', name: 'Turkish Lira',         symbol: '₺',   flag: '🇹🇷', country: 'Turkey'        },
  { code: 'TWD', locale: 'zh-TW', name: 'Taiwan Dollar',        symbol: 'NT$', flag: '🇹🇼', country: 'Taiwan'        },
  { code: 'TZS', locale: 'sw-TZ', name: 'Tanzanian Shilling',   symbol: 'TSh', flag: '🇹🇿', country: 'Tanzania'      },
  { code: 'UAH', locale: 'uk-UA', name: 'Ukrainian Hryvnia',    symbol: '₴',   flag: '🇺🇦', country: 'Ukraine'       },
  { code: 'USD', locale: 'en-US', name: 'US Dollar',            symbol: '$',   flag: '🇺🇸', country: 'United States' },
  { code: 'VND', locale: 'vi-VN', name: 'Vietnamese Dong',      symbol: '₫',   flag: '🇻🇳', country: 'Vietnam'       },
  { code: 'ZAR', locale: 'en-ZA', name: 'South African Rand',   symbol: 'R',   flag: '🇿🇦', country: 'South Africa'  },
].sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_CURRENCY = CURRENCIES.find((c) => c.code === 'PHP')!;
