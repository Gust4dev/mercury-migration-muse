export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          city: string
          complement: string | null
          created_at: string
          district: string | null
          id: string
          number: string | null
          postal_code: string
          recipient: string | null
          state: string
          street: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          city: string
          complement?: string | null
          created_at?: string
          district?: string | null
          id?: string
          number?: string | null
          postal_code: string
          recipient?: string | null
          state: string
          street: string
          user_id?: string | null
        }
        Update: {
          city?: string
          complement?: string | null
          created_at?: string
          district?: string | null
          id?: string
          number?: string | null
          postal_code?: string
          recipient?: string | null
          state?: string
          street?: string
          user_id?: string | null
        }
        Relationships: []
      }
      artwork_approvals: {
        Row: {
          created_at: string
          customer_comment: string | null
          id: string
          order_id: string
          order_item_id: string | null
          preview_url: string
          responded_at: string | null
          status: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_comment?: string | null
          id?: string
          order_id: string
          order_item_id?: string | null
          preview_url: string
          responded_at?: string | null
          status?: string
          version?: number
        }
        Update: {
          created_at?: string
          customer_comment?: string | null
          id?: string
          order_id?: string
          order_item_id?: string | null
          preview_url?: string
          responded_at?: string | null
          status?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "artwork_approvals_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artwork_approvals_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_partners: {
        Row: {
          campaign_id: string
          partner_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          partner_id: string
        }
        Update: {
          campaign_id?: string
          partner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_partners_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_partners_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          budget: number
          channels: string[]
          created_at: string
          description: string | null
          end_date: string | null
          goals: string | null
          id: string
          name: string
          objective: string
          product: string | null
          results: string | null
          segment: string | null
          spent: number
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget?: number
          channels?: string[]
          created_at?: string
          description?: string | null
          end_date?: string | null
          goals?: string | null
          id?: string
          name: string
          objective?: string
          product?: string | null
          results?: string | null
          segment?: string | null
          spent?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          budget?: number
          channels?: string[]
          created_at?: string
          description?: string | null
          end_date?: string | null
          goals?: string | null
          id?: string
          name?: string
          objective?: string
          product?: string | null
          results?: string | null
          segment?: string | null
          spent?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          icon: string | null
          id: string
          image_url: string | null
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      comunidade_leads: {
        Row: {
          bandeira: string
          cidade: string
          created_at: string
          estado: string
          id: string
          perfil: string
          protocol: string
          revenda: string
          sheets_attempts: number
          sheets_last_error: string | null
          sheets_status: string
          sheets_synced_at: string | null
          status: string
          updated_at: string
          utm: NonNullable<Json>
          vendas_mensais: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          bandeira: string
          cidade: string
          created_at?: string
          estado: string
          id?: string
          perfil?: string
          protocol: string
          revenda: string
          sheets_attempts?: number
          sheets_last_error?: string | null
          sheets_status?: string
          sheets_synced_at?: string | null
          status?: string
          updated_at?: string
          utm?: NonNullable<Json>
          vendas_mensais: string
          whatsapp: string
        }
        Update: {
          bandeira?: string
          cidade?: string
          created_at?: string
          estado?: string
          id?: string
          perfil?: string
          protocol?: string
          revenda?: string
          sheets_attempts?: number
          sheets_last_error?: string | null
          sheets_status?: string
          sheets_synced_at?: string | null
          status?: string
          updated_at?: string
          utm?: NonNullable<Json>
          vendas_mensais?: string
          whatsapp?: string
        }
        Relationships: []
      }
      coupons: {
        Row: {
          active: boolean
          category_ids: string[] | null
          code: string
          created_at: string
          discount_type: string
          discount_value: number
          free_shipping: boolean
          id: string
          max_uses: number | null
          min_order_total: number
          product_ids: string[] | null
          segment_ids: string[] | null
          updated_at: string
          used_count: number
          valid_from: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_ids?: string[] | null
          code: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          free_shipping?: boolean
          id?: string
          max_uses?: number | null
          min_order_total?: number
          product_ids?: string[] | null
          segment_ids?: string[] | null
          updated_at?: string
          used_count?: number
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          active?: boolean
          category_ids?: string[] | null
          code?: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          free_shipping?: boolean
          id?: string
          max_uses?: number | null
          min_order_total?: number
          product_ids?: string[] | null
          segment_ids?: string[] | null
          updated_at?: string
          used_count?: number
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      customization_fields: {
        Row: {
          created_at: string
          field_key: string
          field_type: string
          help_text: string | null
          id: string
          label: string
          options: Json | null
          product_id: string
          required: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field_key: string
          field_type?: string
          help_text?: string | null
          id?: string
          label: string
          options?: Json | null
          product_id: string
          required?: boolean
          sort_order?: number
        }
        Update: {
          created_at?: string
          field_key?: string
          field_type?: string
          help_text?: string | null
          id?: string
          label?: string
          options?: Json | null
          product_id?: string
          required?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "customization_fields_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      indexnow_history: {
        Row: {
          api_status: number | null
          created_at: string
          id: string
          reason: string
          response: string | null
          state: string
          urls: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          api_status?: number | null
          created_at?: string
          id?: string
          reason: string
          response?: string | null
          state: string
          urls: NonNullable<Json>
        }
        Update: {
          api_status?: number | null
          created_at?: string
          id?: string
          reason?: string
          response?: string | null
          state?: string
          urls?: NonNullable<Json>
        }
        Relationships: []
      }
      indexnow_queue: {
        Row: {
          attempts: number
          content_hash: string | null
          last_error: string | null
          next_attempt_at: string
          reason: string
          revision: number
          sent_revision: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          content_hash?: string | null
          last_error?: string | null
          next_attempt_at?: string
          reason: string
          revision?: number
          sent_revision?: number
          updated_at?: string
          url: string
        }
        Update: {
          attempts?: number
          content_hash?: string | null
          last_error?: string | null
          next_attempt_at?: string
          reason?: string
          revision?: number
          sent_revision?: number
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      indexnow_state: {
        Row: {
          checked_at: string | null
          deferred_until: string | null
          id: number
          last_error: string | null
          last_manifest_hash: string | null
          locked_until: string | null
          next_allowed_at: string | null
          verification: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string | null
          deferred_until?: string | null
          id: number
          last_error?: string | null
          last_manifest_hash?: string | null
          locked_until?: string | null
          next_allowed_at?: string | null
          verification?: string
        }
        Update: {
          checked_at?: string | null
          deferred_until?: string | null
          id?: number
          last_error?: string | null
          last_manifest_hash?: string | null
          locked_until?: string | null
          next_allowed_at?: string | null
          verification?: string
        }
        Relationships: []
      }
      institutional_indicator_history: {
        Row: {
          action: string
          actor_id: string | null
          after_data: Json | null
          before_data: Json | null
          created_at: string
          id: string
          indicator_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          id?: string
          indicator_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          id?: string
          indicator_id?: string
        }
        Relationships: []
      }
      institutional_indicators: {
        Row: {
          created_at: string
          description: string
          id: string
          last_updated: string | null
          methodology: string
          name: string
          pages: string[]
          prefix: string
          published: boolean
          segment: string
          sort_order: number
          source: string
          suffix: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          last_updated?: string | null
          methodology?: string
          name: string
          pages?: string[]
          prefix?: string
          published?: boolean
          segment: string
          sort_order?: number
          source?: string
          suffix?: string
          updated_at?: string
          value: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          last_updated?: string | null
          methodology?: string
          name?: string
          pages?: string[]
          prefix?: string
          published?: boolean
          segment?: string
          sort_order?: number
          source?: string
          suffix?: string
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      institutional_initiatives: {
        Row: {
          description: string
          destination: string | null
          id: string
          name: string
          published: boolean
          segment: string
          sort_order: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description: string
          destination?: string | null
          id?: string
          name: string
          published?: boolean
          segment?: string
          sort_order?: number
          status: string
          updated_at?: string
        }
        Update: {
          description?: string
          destination?: string | null
          id?: string
          name?: string
          published?: boolean
          segment?: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      link_clicks: {
        Row: {
          browser: string | null
          campaign_id: string | null
          created_at: string
          destination_url: string | null
          device: string | null
          id: string
          is_admin: boolean
          is_bot: boolean
          link_id: string
          partner_id: string | null
          referrer: string | null
          session_id: string | null
          utm: NonNullable<Json>
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          campaign_id?: string | null
          created_at?: string
          destination_url?: string | null
          device?: string | null
          id?: string
          is_admin?: boolean
          is_bot?: boolean
          link_id: string
          partner_id?: string | null
          referrer?: string | null
          session_id?: string | null
          utm?: NonNullable<Json>
          visitor_id?: string | null
        }
        Update: {
          browser?: string | null
          campaign_id?: string | null
          created_at?: string
          destination_url?: string | null
          device?: string | null
          id?: string
          is_admin?: boolean
          is_bot?: boolean
          link_id?: string
          partner_id?: string | null
          referrer?: string | null
          session_id?: string | null
          utm?: NonNullable<Json>
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "link_clicks_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "tracked_links"
            referencedColumns: ["id"]
          },
        ]
      }
      order_item_files: {
        Row: {
          created_at: string
          field_key: string | null
          file_name: string | null
          file_url: string
          id: string
          order_item_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field_key?: string | null
          file_name?: string | null
          file_url: string
          id?: string
          order_item_id: string
        }
        Update: {
          created_at?: string
          field_key?: string | null
          file_name?: string | null
          file_url?: string
          id?: string
          order_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_item_files_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          base_price: number | null
          created_at: string
          customization: Json | null
          id: string
          line_total: number
          order_id: string
          product_id: string | null
          product_image: string | null
          product_name: string
          product_slug: string | null
          production_days: number
          quantity: number
          requires_artwork: boolean
          sku: string | null
          unit_price: number
          variants: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          base_price?: number | null
          created_at?: string
          customization?: Json | null
          id?: string
          line_total: number
          order_id: string
          product_id?: string | null
          product_image?: string | null
          product_name: string
          product_slug?: string | null
          production_days?: number
          quantity?: number
          requires_artwork?: boolean
          sku?: string | null
          unit_price: number
          variants?: NonNullable<Json>
        }
        Update: {
          base_price?: number | null
          created_at?: string
          customization?: Json | null
          id?: string
          line_total?: number
          order_id?: string
          product_id?: string | null
          product_image?: string | null
          product_name?: string
          product_slug?: string | null
          production_days?: number
          quantity?: number
          requires_artwork?: boolean
          sku?: string | null
          unit_price?: number
          variants?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          coupon_code: string | null
          created_at: string
          customer_document: string | null
          customer_email: string
          customer_name: string
          customer_phone: string | null
          delivery_method: string
          discount_total: number
          id: string
          mercado_pago_order_id: string | null
          notes: string | null
          order_number: string
          paid_at: string | null
          payment_method: string | null
          payment_status: string
          payment_status_detail: string | null
          pickup_location_id: string | null
          production_days: number
          requires_artwork: boolean
          shipping_carrier: string | null
          shipping_city: string | null
          shipping_complement: string | null
          shipping_cost: number
          shipping_days_max: number | null
          shipping_days_min: number | null
          shipping_district: string | null
          shipping_number: string | null
          shipping_origin_postal_code: string | null
          shipping_postal_code: string | null
          shipping_provider: string | null
          shipping_quote_data: Json | null
          shipping_quoted_at: string | null
          shipping_service: string | null
          shipping_service_id: string | null
          shipping_state: string | null
          shipping_street: string | null
          status: string
          subtotal: number
          total: number
          tracking_code: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          coupon_code?: string | null
          created_at?: string
          customer_document?: string | null
          customer_email: string
          customer_name: string
          customer_phone?: string | null
          delivery_method?: string
          discount_total?: number
          id?: string
          mercado_pago_order_id?: string | null
          notes?: string | null
          order_number: string
          paid_at?: string | null
          payment_method?: string | null
          payment_status?: string
          payment_status_detail?: string | null
          pickup_location_id?: string | null
          production_days?: number
          requires_artwork?: boolean
          shipping_carrier?: string | null
          shipping_city?: string | null
          shipping_complement?: string | null
          shipping_cost?: number
          shipping_days_max?: number | null
          shipping_days_min?: number | null
          shipping_district?: string | null
          shipping_number?: string | null
          shipping_origin_postal_code?: string | null
          shipping_postal_code?: string | null
          shipping_provider?: string | null
          shipping_quote_data?: Json | null
          shipping_quoted_at?: string | null
          shipping_service?: string | null
          shipping_service_id?: string | null
          shipping_state?: string | null
          shipping_street?: string | null
          status?: string
          subtotal?: number
          total?: number
          tracking_code?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          coupon_code?: string | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string
          customer_name?: string
          customer_phone?: string | null
          delivery_method?: string
          discount_total?: number
          id?: string
          mercado_pago_order_id?: string | null
          notes?: string | null
          order_number?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_status?: string
          payment_status_detail?: string | null
          pickup_location_id?: string | null
          production_days?: number
          requires_artwork?: boolean
          shipping_carrier?: string | null
          shipping_city?: string | null
          shipping_complement?: string | null
          shipping_cost?: number
          shipping_days_max?: number | null
          shipping_days_min?: number | null
          shipping_district?: string | null
          shipping_number?: string | null
          shipping_origin_postal_code?: string | null
          shipping_postal_code?: string | null
          shipping_provider?: string | null
          shipping_quote_data?: Json | null
          shipping_quoted_at?: string | null
          shipping_service?: string | null
          shipping_service_id?: string | null
          shipping_state?: string | null
          shipping_street?: string | null
          status?: string
          subtotal?: number
          total?: number
          tracking_code?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_pickup_location_id_fkey"
            columns: ["pickup_location_id"]
            isOneToOne: false
            referencedRelation: "pickup_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_deliverables: {
        Row: {
          campaign_id: string | null
          content_type: string
          created_at: string
          done_date: string | null
          due_date: string | null
          evidence_url: string | null
          id: string
          notes: string | null
          partner_id: string
          post_url: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          content_type: string
          created_at?: string
          done_date?: string | null
          due_date?: string | null
          evidence_url?: string | null
          id?: string
          notes?: string | null
          partner_id: string
          post_url?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string | null
          content_type?: string
          created_at?: string
          done_date?: string | null
          due_date?: string | null
          evidence_url?: string | null
          id?: string
          notes?: string | null
          partner_id?: string
          post_url?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_deliverables_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_deliverables_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_payments: {
        Row: {
          amount: number
          campaign_id: string | null
          created_at: string
          due_date: string | null
          id: string
          kind: string
          notes: string | null
          paid_at: string | null
          partner_id: string
          receipt_url: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          campaign_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          kind?: string
          notes?: string | null
          paid_at?: string | null
          partner_id: string
          receipt_url?: string | null
        }
        Update: {
          amount?: number
          campaign_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          kind?: string
          notes?: string | null
          paid_at?: string | null
          partner_id?: string
          receipt_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_payments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payments_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          city: string | null
          commission_percent: number | null
          compensation_type: string
          contract_value: number
          created_at: string
          email: string | null
          end_date: string | null
          followers: number | null
          full_name: string
          goals: string | null
          id: string
          instagram: string | null
          non_financial: string | null
          notes: string | null
          obligations: string | null
          payment_frequency: string | null
          photo_url: string | null
          segments: string[]
          start_date: string | null
          state: string | null
          status: string
          tiktok: string | null
          trade_name: string | null
          updated_at: string
          whatsapp: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          commission_percent?: number | null
          compensation_type?: string
          contract_value?: number
          created_at?: string
          email?: string | null
          end_date?: string | null
          followers?: number | null
          full_name: string
          goals?: string | null
          id?: string
          instagram?: string | null
          non_financial?: string | null
          notes?: string | null
          obligations?: string | null
          payment_frequency?: string | null
          photo_url?: string | null
          segments?: string[]
          start_date?: string | null
          state?: string | null
          status?: string
          tiktok?: string | null
          trade_name?: string | null
          updated_at?: string
          whatsapp?: string | null
          youtube?: string | null
        }
        Update: {
          city?: string | null
          commission_percent?: number | null
          compensation_type?: string
          contract_value?: number
          created_at?: string
          email?: string | null
          end_date?: string | null
          followers?: number | null
          full_name?: string
          goals?: string | null
          id?: string
          instagram?: string | null
          non_financial?: string | null
          notes?: string | null
          obligations?: string | null
          payment_frequency?: string | null
          photo_url?: string | null
          segments?: string[]
          start_date?: string | null
          state?: string | null
          status?: string
          tiktok?: string | null
          trade_name?: string | null
          updated_at?: string
          whatsapp?: string | null
          youtube?: string | null
        }
        Relationships: []
      }
      payment_webhook_events: {
        Row: {
          created_at: string
          event_id: string
          id: string
          payload: Json | null
          processed_at: string | null
          provider: string
          resource_id: string | null
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
          provider?: string
          resource_id?: string | null
          topic?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
          provider?: string
          resource_id?: string | null
          topic?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          card_brand: string | null
          card_last_four: string | null
          created_at: string
          environment: string
          expires_at: string | null
          external_reference: string | null
          id: string
          idempotency_key: string | null
          installments: number | null
          mercado_pago_order_id: string | null
          method: string | null
          order_id: string
          paid_at: string | null
          provider: string | null
          provider_payment_id: string | null
          qr_code: string | null
          qr_code_base64: string | null
          raw: Json | null
          status: string
          status_detail: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          card_brand?: string | null
          card_last_four?: string | null
          created_at?: string
          environment?: string
          expires_at?: string | null
          external_reference?: string | null
          id?: string
          idempotency_key?: string | null
          installments?: number | null
          mercado_pago_order_id?: string | null
          method?: string | null
          order_id: string
          paid_at?: string | null
          provider?: string | null
          provider_payment_id?: string | null
          qr_code?: string | null
          qr_code_base64?: string | null
          raw?: Json | null
          status?: string
          status_detail?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          card_brand?: string | null
          card_last_four?: string | null
          created_at?: string
          environment?: string
          expires_at?: string | null
          external_reference?: string | null
          id?: string
          idempotency_key?: string | null
          installments?: number | null
          mercado_pago_order_id?: string | null
          method?: string | null
          order_id?: string
          paid_at?: string | null
          provider?: string | null
          provider_payment_id?: string | null
          qr_code?: string | null
          qr_code_base64?: string | null
          raw?: Json | null
          status?: string
          status_detail?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      pickup_locations: {
        Row: {
          active: boolean
          address: string
          city: string | null
          created_at: string
          id: string
          name: string
          opening_hours: string | null
          postal_code: string | null
          ready_in_days: number
          state: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address: string
          city?: string | null
          created_at?: string
          id?: string
          name: string
          opening_hours?: string | null
          postal_code?: string | null
          ready_in_days?: number
          state?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          address?: string
          city?: string | null
          created_at?: string
          id?: string
          name?: string
          opening_hours?: string | null
          postal_code?: string | null
          ready_in_days?: number
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          category_id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          product_id: string
        }
        Update: {
          category_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_categories_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_images: {
        Row: {
          alt: string | null
          created_at: string
          id: string
          product_id: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string | null
          created_at?: string
          id?: string
          product_id: string
          sort_order?: number
          url: string
        }
        Update: {
          alt?: string | null
          created_at?: string
          id?: string
          product_id?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_segments: {
        Row: {
          product_id: string
          segment_id: string
        }
        ComputedFields: never
        Insert: {
          product_id: string
          segment_id: string
        }
        Update: {
          product_id?: string
          segment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_segments_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_segments_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variant_options: {
        Row: {
          available: boolean
          created_at: string
          height_cm: number | null
          id: string
          image_urls: string[]
          label: string
          length_cm: number | null
          price_delta: number
          price_override: number | null
          sort_order: number
          variant_id: string
          weight_g: number | null
          width_cm: number | null
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          created_at?: string
          height_cm?: number | null
          id?: string
          image_urls?: string[]
          label: string
          length_cm?: number | null
          price_delta?: number
          price_override?: number | null
          sort_order?: number
          variant_id: string
          weight_g?: number | null
          width_cm?: number | null
        }
        Update: {
          available?: boolean
          created_at?: string
          height_cm?: number | null
          id?: string
          image_urls?: string[]
          label?: string
          length_cm?: number | null
          price_delta?: number
          price_override?: number | null
          sort_order?: number
          variant_id?: string
          weight_g?: number | null
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_variant_options_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          id: string
          name: string
          product_id: string
          required: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          product_id: string
          required?: boolean
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          product_id?: string
          required?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean
          best_seller: boolean
          compare_at_price: number | null
          cost: number | null
          created_at: string
          customizable: boolean
          description: string | null
          featured: boolean
          height_cm: number
          id: string
          is_new: boolean
          length_cm: number
          made_to_order: boolean
          max_per_package: number | null
          name: string
          on_sale: boolean
          pix_discount_percent: number | null
          price: number
          production_days: number
          rating: number
          reviews_count: number
          sales_count: number
          seo_description: string | null
          seo_title: string | null
          short_description: string | null
          sku: string | null
          slug: string
          stock: number
          updated_at: string
          weight_g: number
          width_cm: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          best_seller?: boolean
          compare_at_price?: number | null
          cost?: number | null
          created_at?: string
          customizable?: boolean
          description?: string | null
          featured?: boolean
          height_cm?: number
          id?: string
          is_new?: boolean
          length_cm?: number
          made_to_order?: boolean
          max_per_package?: number | null
          name: string
          on_sale?: boolean
          pix_discount_percent?: number | null
          price?: number
          production_days?: number
          rating?: number
          reviews_count?: number
          sales_count?: number
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          sku?: string | null
          slug: string
          stock?: number
          updated_at?: string
          weight_g?: number
          width_cm?: number
        }
        Update: {
          active?: boolean
          best_seller?: boolean
          compare_at_price?: number | null
          cost?: number | null
          created_at?: string
          customizable?: boolean
          description?: string | null
          featured?: boolean
          height_cm?: number
          id?: string
          is_new?: boolean
          length_cm?: number
          made_to_order?: boolean
          max_per_package?: number | null
          name?: string
          on_sale?: boolean
          pix_discount_percent?: number | null
          price?: number
          production_days?: number
          rating?: number
          reviews_count?: number
          sales_count?: number
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          sku?: string | null
          slug?: string
          stock?: number
          updated_at?: string
          weight_g?: number
          width_cm?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          document: string | null
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          document?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      quantity_pricing: {
        Row: {
          created_at: string
          id: string
          max_qty: number | null
          min_qty: number
          product_id: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_qty?: number | null
          min_qty: number
          product_id: string
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          max_qty?: number | null
          min_qty?: number
          product_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "quantity_pricing_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          approved: boolean
          author_name: string | null
          comment: string | null
          created_at: string
          id: string
          product_id: string
          rating: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          author_name?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          product_id: string
          rating: number
          user_id?: string | null
        }
        Update: {
          approved?: boolean
          author_name?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          product_id?: string
          rating?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      segments: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          icon: string | null
          id: string
          image_url: string | null
          name: string
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name: string
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          name?: string
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      shipments: {
        Row: {
          carrier: string | null
          created_at: string
          delivered_at: string | null
          id: string
          label_url: string | null
          order_id: string
          service: string | null
          shipped_at: string | null
          status: string
          tracking_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carrier?: string | null
          created_at?: string
          delivered_at?: string | null
          id?: string
          label_url?: string | null
          order_id: string
          service?: string | null
          shipped_at?: string | null
          status?: string
          tracking_code?: string | null
          updated_at?: string
        }
        Update: {
          carrier?: string | null
          created_at?: string
          delivered_at?: string | null
          id?: string
          label_url?: string | null
          order_id?: string
          service?: string | null
          shipped_at?: string | null
          status?: string
          tracking_code?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_quotes: {
        Row: {
          created_at: string
          destination_postal_code: string | null
          expires_at: string | null
          id: string
          items: Json | null
          items_hash: string | null
          options: Json | null
          order_id: string | null
          origin_postal_code: string | null
          packages: Json | null
          provider: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_postal_code?: string | null
          expires_at?: string | null
          id?: string
          items?: Json | null
          items_hash?: string | null
          options?: Json | null
          order_id?: string | null
          origin_postal_code?: string | null
          packages?: Json | null
          provider?: string
        }
        Update: {
          created_at?: string
          destination_postal_code?: string | null
          expires_at?: string | null
          id?: string
          items?: Json | null
          items_hash?: string | null
          options?: Json | null
          order_id?: string | null
          origin_postal_code?: string | null
          packages?: Json | null
          provider?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipping_quotes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_settings: {
        Row: {
          created_at: string
          disabled_services: NonNullable<Json>
          free_shipping_local: boolean
          free_shipping_local_city: string
          free_shipping_min_total: number | null
          handling_days: number
          id: number
          origin_city: string
          origin_country: string
          origin_postal_code: string
          origin_state: string
          quote_ttl_minutes: number
          shipping_markup_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          disabled_services?: NonNullable<Json>
          free_shipping_local?: boolean
          free_shipping_local_city?: string
          free_shipping_min_total?: number | null
          handling_days?: number
          id?: number
          origin_city?: string
          origin_country?: string
          origin_postal_code?: string
          origin_state?: string
          quote_ttl_minutes?: number
          shipping_markup_percent?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          disabled_services?: NonNullable<Json>
          free_shipping_local?: boolean
          free_shipping_local_city?: string
          free_shipping_min_total?: number | null
          handling_days?: number
          id?: number
          origin_city?: string
          origin_country?: string
          origin_postal_code?: string
          origin_state?: string
          quote_ttl_minutes?: number
          shipping_markup_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tracked_link_destinations: {
        Row: {
          changed_at: string
          destination_url: string
          id: string
          link_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          destination_url: string
          id?: string
          link_id: string
        }
        Update: {
          changed_at?: string
          destination_url?: string
          id?: string
          link_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracked_link_destinations_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "tracked_links"
            referencedColumns: ["id"]
          },
        ]
      }
      tracked_links: {
        Row: {
          campaign_id: string | null
          channel: string | null
          content_type: string | null
          created_at: string
          destination_url: string
          expires_at: string | null
          id: string
          name: string
          notes: string | null
          partner_id: string | null
          product: string | null
          segment: string | null
          slug: string
          status: string
          updated_at: string
          utm: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          channel?: string | null
          content_type?: string | null
          created_at?: string
          destination_url: string
          expires_at?: string | null
          id?: string
          name: string
          notes?: string | null
          partner_id?: string | null
          product?: string | null
          segment?: string | null
          slug: string
          status?: string
          updated_at?: string
          utm?: NonNullable<Json>
        }
        Update: {
          campaign_id?: string | null
          channel?: string | null
          content_type?: string | null
          created_at?: string
          destination_url?: string
          expires_at?: string | null
          id?: string
          name?: string
          notes?: string | null
          partner_id?: string | null
          product?: string | null
          segment?: string | null
          slug?: string
          status?: string
          updated_at?: string
          utm?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "tracked_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracked_links_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_order: { Args: { _order_id: string }; Returns: boolean }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_order_public: {
        Args: { _email: string; _order_number: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      indexnow_claim: { Args: Record<PropertyKey, never>; Returns: boolean }
      indexnow_defer: { Args: Record<PropertyKey, never>; Returns: number }
      indexnow_enqueue: {
        Args: { _hash?: string; _reason: string; _url: string }
        Returns: undefined
      }
      indexnow_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      indexnow_wake: { Args: Record<PropertyKey, never>; Returns: undefined }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      resolve_tracked_link: {
        Args: {
          _referrer: string
          _session: string
          _slug: string
          _ua: string
          _utm: Json
          _visitor: string
        }
        Returns: Json
      }
      submit_comunidade_lead: {
        Args: {
          _bandeira: string
          _cidade: string
          _estado: string
          _perfil: string
          _revenda: string
          _utm: Json
          _vendas: string
          _whatsapp: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "customer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "customer"],
    },
  },
} as const
