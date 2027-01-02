export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '13.0.5'
  }
  public: {
    Tables: {
      AFFILIATE_CONVERSIONS: {
        Row: {
          affiliate_code: string
          amount_cents: number
          commission_amount: number
          converted_user_id: string
          created_at: string
          currency: string
          id: string
          status: string
          stripe_payment_intent_id: string | null
        }
        Insert: {
          affiliate_code: string
          amount_cents: number
          commission_amount: number
          converted_user_id: string
          created_at?: string
          currency: string
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
        }
        Update: {
          affiliate_code?: string
          amount_cents?: number
          commission_amount?: number
          converted_user_id?: string
          created_at?: string
          currency?: string
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'AFFILIATE_CONVERSIONS_affiliate_code_fkey'
            columns: ['affiliate_code']
            isOneToOne: false
            referencedRelation: 'AFFILIATES'
            referencedColumns: ['code']
          },
        ]
      }
      AFFILIATES: {
        Row: {
          code: string
          commission_rate: number
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          code: string
          commission_rate?: number
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          code?: string
          commission_rate?: number
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      DISCOVERY_ANALYTICS: {
        Row: {
          cost_usd: number | null
          created_at: string
          duration_ms: number | null
          emails_scanned: number | null
          error_message: string | null
          id: string
          input_tokens: number | null
          is_byok: boolean
          mode: string
          model: string | null
          one_time_id: string | null
          output_tokens: number | null
          provider: string
          run_id: string | null
          status: string
          teaser_id: string | null
          user_id: string | null
          charges_extracted: number | null
          dropped_by_reason: Json | null
          kept_by_reason: Json | null
          oldest_email_date: string | null
          subscriptions_kept: number | null
          truncated: boolean | null
          units_failed: number | null
          units_total: number | null
        }
        Insert: {
          cost_usd?: number | null
          created_at?: string
          duration_ms?: number | null
          emails_scanned?: number | null
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          is_byok?: boolean
          mode: string
          model?: string | null
          one_time_id?: string | null
          output_tokens?: number | null
          provider: string
          run_id?: string | null
          status?: string
          teaser_id?: string | null
          user_id?: string | null
          charges_extracted?: number | null
          dropped_by_reason?: Json | null
          kept_by_reason?: Json | null
          oldest_email_date?: string | null
          subscriptions_kept?: number | null
          truncated?: boolean | null
          units_failed?: number | null
          units_total?: number | null
        }
        Update: {
          cost_usd?: number | null
          created_at?: string
          duration_ms?: number | null
          emails_scanned?: number | null
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          is_byok?: boolean
          mode?: string
          model?: string | null
          one_time_id?: string | null
          output_tokens?: number | null
          provider?: string
          run_id?: string | null
          status?: string
          teaser_id?: string | null
          user_id?: string | null
          charges_extracted?: number | null
          dropped_by_reason?: Json | null
          kept_by_reason?: Json | null
          oldest_email_date?: string | null
          subscriptions_kept?: number | null
          truncated?: boolean | null
          units_failed?: number | null
          units_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'DISCOVERY_ANALYTICS_run_id_fkey'
            columns: ['run_id']
            isOneToOne: true
            referencedRelation: 'DISCOVERY_RUNS'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'DISCOVERY_ANALYTICS_teaser_id_fkey'
            columns: ['teaser_id']
            isOneToOne: true
            referencedRelation: 'DISCOVERY_TEASERS'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'DISCOVERY_ANALYTICS_one_time_id_fkey'
            columns: ['one_time_id']
            isOneToOne: true
            referencedRelation: 'ONE_TIME_DISCOVERIES'
            referencedColumns: ['stripe_payment_intent_id']
          },
        ]
      }
      DISCOVERY_RUNS: {
        Row: {
          discovered_at: string
          email_address: string
          id: string
          is_byok: boolean
          provider: string
          subscriptions_found: number
          user_id: string
        }
        Insert: {
          discovered_at?: string
          email_address: string
          id?: string
          is_byok?: boolean
          provider: string
          subscriptions_found?: number
          user_id: string
        }
        Update: {
          discovered_at?: string
          email_address?: string
          id?: string
          is_byok?: boolean
          provider?: string
          subscriptions_found?: number
          user_id?: string
        }
        Relationships: []
      }
      DISCOVERY_TEASERS: {
        Row: {
          claimed: boolean
          created_at: string
          email_address: string
          expires_at: string
          id: string
          payload_encrypted: string
          provider: string
          subscriptions_found: number
          user_id: string
        }
        Insert: {
          claimed?: boolean
          created_at?: string
          email_address: string
          expires_at?: string
          id?: string
          payload_encrypted: string
          provider: string
          subscriptions_found?: number
          user_id: string
        }
        Update: {
          claimed?: boolean
          created_at?: string
          email_address?: string
          expires_at?: string
          id?: string
          payload_encrypted?: string
          provider?: string
          subscriptions_found?: number
          user_id?: string
        }
        Relationships: []
      }
      SUBSCRIPTION_SERVICES: {
        Row: {
          category: Database['public']['Enums']['SUBSCRIPTION_CATEGORY']
          domains: string[] | null
          id: number
          name: string | null
          name_key: string | null
          unsubscribe_url: string | null
          url: string | null
        }
        Insert: {
          category?: Database['public']['Enums']['SUBSCRIPTION_CATEGORY']
          domains?: string[] | null
          id?: number
          name?: string | null
          name_key?: string | null
          unsubscribe_url?: string | null
          url?: string | null
        }
        Update: {
          category?: Database['public']['Enums']['SUBSCRIPTION_CATEGORY']
          domains?: string[] | null
          id?: number
          name?: string | null
          name_key?: string | null
          unsubscribe_url?: string | null
          url?: string | null
        }
        Relationships: []
      }
      USER_API_KEYS: {
        Row: {
          created_at: string | null
          encrypted_key: string
          id: string
          key_hint: string | null
          model: string
          provider: string
          updated_at: string | null
          user_id: string
          validated_at: string | null
        }
        Insert: {
          created_at?: string | null
          encrypted_key: string
          id?: string
          key_hint?: string | null
          model: string
          provider: string
          updated_at?: string | null
          user_id: string
          validated_at?: string | null
        }
        Update: {
          created_at?: string | null
          encrypted_key?: string
          id?: string
          key_hint?: string | null
          model?: string
          provider?: string
          updated_at?: string | null
          user_id?: string
          validated_at?: string | null
        }
        Relationships: []
      }
      USER_SETTINGS: {
        Row: {
          active_key_id: string | null
          email_reminders_enabled: boolean | null
          reminder_days_before: number | null
          user_id: string
        }
        Insert: {
          active_key_id?: string | null
          email_reminders_enabled?: boolean | null
          reminder_days_before?: number | null
          user_id: string
        }
        Update: {
          active_key_id?: string | null
          email_reminders_enabled?: boolean | null
          reminder_days_before?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'USER_SETTINGS_active_key_id_fkey'
            columns: ['active_key_id']
            isOneToOne: false
            referencedRelation: 'USER_API_KEYS'
            referencedColumns: ['id']
          },
        ]
      }
      USER_SUBSCRIPTIONS: {
        Row: {
          auto_renew: boolean
          created_at: string
          currency: Database['public']['Enums']['CURRENCY_CODE']
          end_date: string | null
          id: number
          payment_method: string | null
          period: Database['public']['Enums']['BILLING_PERIOD']
          price: number | null
          source_email: string | null
          start_date: string | null
          subscription_service_id: number
          unsubscribe_url: string | null
          user_id: string | null
        }
        Insert: {
          auto_renew?: boolean
          created_at?: string
          currency?: Database['public']['Enums']['CURRENCY_CODE']
          end_date?: string | null
          id?: number
          payment_method?: string | null
          period?: Database['public']['Enums']['BILLING_PERIOD']
          price?: number | null
          source_email?: string | null
          start_date?: string | null
          subscription_service_id: number
          unsubscribe_url?: string | null
          user_id?: string | null
        }
        Update: {
          auto_renew?: boolean
          created_at?: string
          currency?: Database['public']['Enums']['CURRENCY_CODE']
          end_date?: string | null
          id?: number
          payment_method?: string | null
          period?: Database['public']['Enums']['BILLING_PERIOD']
          price?: number | null
          source_email?: string | null
          start_date?: string | null
          subscription_service_id?: number
          unsubscribe_url?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'USER_SUBSCRIPTIONS_subscription_service_id_fkey'
            columns: ['subscription_service_id']
            isOneToOne: false
            referencedRelation: 'SUBSCRIPTION_SERVICES'
            referencedColumns: ['id']
          },
        ]
      }
      USER_TIERS: {
        Row: {
          created_at: string
          date_upgraded: string | null
          pending_upgrade_email: string | null
          stripe_payment_intent_id: string | null
          tier: Database['public']['Enums']['TIER_TYPE']
          user_id: string
        }
        Insert: {
          created_at?: string
          date_upgraded?: string | null
          pending_upgrade_email?: string | null
          stripe_payment_intent_id?: string | null
          tier?: Database['public']['Enums']['TIER_TYPE']
          user_id: string
        }
        Update: {
          created_at?: string
          date_upgraded?: string | null
          pending_upgrade_email?: string | null
          stripe_payment_intent_id?: string | null
          tier?: Database['public']['Enums']['TIER_TYPE']
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      user_email_tier: {
        Row: {
          email: string | null
          tier: Database['public']['Enums']['TIER_TYPE'] | null
          user_id: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      merchant_key: { Args: { raw: string }; Returns: string }
      strip_billing_cycle: { Args: { raw: string }; Returns: string }
      process_subscription_renewals: {
        Args: never
        Returns: {
          renewed_count: number
          subscription_ids: number[]
        }[]
      }
    }
    Enums: {
      BILLING_PERIOD: 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'
      CURRENCY_CODE:
        | 'AED'
        | 'AFN'
        | 'ALL'
        | 'AMD'
        | 'ANG'
        | 'AOA'
        | 'ARS'
        | 'AUD'
        | 'AWG'
        | 'AZN'
        | 'BAM'
        | 'BBD'
        | 'BDT'
        | 'BGN'
        | 'BHD'
        | 'BIF'
        | 'BMD'
        | 'BND'
        | 'BOB'
        | 'BRL'
        | 'BSD'
        | 'BTN'
        | 'BWP'
        | 'BYN'
        | 'BZD'
        | 'CAD'
        | 'CDF'
        | 'CHF'
        | 'CLP'
        | 'CNY'
        | 'COP'
        | 'CRC'
        | 'CUC'
        | 'CUP'
        | 'CVE'
        | 'CZK'
        | 'DJF'
        | 'DKK'
        | 'DOP'
        | 'DZD'
        | 'EGP'
        | 'ERN'
        | 'ETB'
        | 'EUR'
        | 'FJD'
        | 'FKP'
        | 'GBP'
        | 'GEL'
        | 'GHS'
        | 'GIP'
        | 'GMD'
        | 'GNF'
        | 'GTQ'
        | 'GYD'
        | 'HKD'
        | 'HNL'
        | 'HRK'
        | 'HTG'
        | 'HUF'
        | 'IDR'
        | 'ILS'
        | 'INR'
        | 'IQD'
        | 'IRR'
        | 'ISK'
        | 'JMD'
        | 'JOD'
        | 'JPY'
        | 'KES'
        | 'KGS'
        | 'KHR'
        | 'KMF'
        | 'KPW'
        | 'KRW'
        | 'KWD'
        | 'KYD'
        | 'KZT'
        | 'LAK'
        | 'LBP'
        | 'LKR'
        | 'LRD'
        | 'LSL'
        | 'LYD'
        | 'MAD'
        | 'MDL'
        | 'MGA'
        | 'MKD'
        | 'MMK'
        | 'MNT'
        | 'MOP'
        | 'MRU'
        | 'MUR'
        | 'MVR'
        | 'MWK'
        | 'MXN'
        | 'MYR'
        | 'MZN'
        | 'NAD'
        | 'NGN'
        | 'NIO'
        | 'NOK'
        | 'NPR'
        | 'NZD'
        | 'OMR'
        | 'PAB'
        | 'PEN'
        | 'PGK'
        | 'PHP'
        | 'PKR'
        | 'PLN'
        | 'PYG'
        | 'QAR'
        | 'RON'
        | 'RSD'
        | 'RUB'
        | 'RWF'
        | 'SAR'
        | 'SBD'
        | 'SCR'
        | 'SDG'
        | 'SEK'
        | 'SGD'
        | 'SHP'
        | 'SLE'
        | 'SLL'
        | 'SOS'
        | 'SRD'
        | 'SSP'
        | 'STN'
        | 'SVC'
        | 'SYP'
        | 'SZL'
        | 'THB'
        | 'TJS'
        | 'TMT'
        | 'TND'
        | 'TOP'
        | 'TRY'
        | 'TTD'
        | 'TWD'
        | 'TZS'
        | 'UAH'
        | 'UGX'
        | 'USD'
        | 'UYU'
        | 'UZS'
        | 'VES'
        | 'VND'
        | 'VUV'
        | 'WST'
        | 'XAF'
        | 'XCD'
        | 'XCG'
        | 'XDR'
        | 'XOF'
        | 'XPF'
        | 'XSU'
        | 'YER'
        | 'ZAR'
        | 'ZMW'
        | 'ZWG'
        | 'ZWL'
      SUBSCRIPTION_CATEGORY:
        | 'Entertainment'
        | 'Utilities'
        | 'Other'
        | 'AI'
        | 'Health & Wellness'
        | 'Food & Beverage'
        | 'Education'
        | 'News & Content'
        | 'Software'
        | 'Financial'
        | 'Transportation'
      TIER_TYPE: 'BASIC' | 'PRO'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      BILLING_PERIOD: ['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY'],
      CURRENCY_CODE: [
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHF',
        'CLP',
        'CNY',
        'COP',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLE',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'UYU',
        'UZS',
        'VES',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XCD',
        'XCG',
        'XDR',
        'XOF',
        'XPF',
        'XSU',
        'YER',
        'ZAR',
        'ZMW',
        'ZWG',
        'ZWL',
      ],
      SUBSCRIPTION_CATEGORY: [
        'Entertainment',
        'Utilities',
        'Other',
        'AI',
        'Health & Wellness',
        'Food & Beverage',
        'Education',
        'News & Content',
        'Software',
        'Financial',
        'Transportation',
      ],
      TIER_TYPE: ['BASIC', 'PRO'],
    },
  },
} as const
