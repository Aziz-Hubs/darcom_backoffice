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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      appointment_actions: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      appointment_alert_types: {
        Row: {
          id: string
          type_ar: string
          type_en: string
        }
        Insert: {
          id: string
          type_ar: string
          type_en: string
        }
        Update: {
          id?: string
          type_ar?: string
          type_en?: string
        }
        Relationships: []
      }
      appointment_alerts: {
        Row: {
          agent_id: string
          appointment_id: string | null
          created_at: string
          description: string
          id: string
          severity: string
          status: string
          type: string
        }
        Insert: {
          agent_id: string
          appointment_id?: string | null
          created_at?: string
          description: string
          id?: string
          severity: string
          status?: string
          type: string
        }
        Update: {
          agent_id?: string
          appointment_id?: string | null
          created_at?: string
          description?: string
          id?: string
          severity?: string
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_alerts_type_fkey"
            columns: ["type"]
            isOneToOne: false
            referencedRelation: "appointment_alert_types"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_attachments: {
        Row: {
          appointment_id: string
          created_at: string
          id: string
          media_type_id: string
          notes: string | null
          uploaded_by: string
          url: string
        }
        Insert: {
          appointment_id: string
          created_at?: string
          id?: string
          media_type_id: string
          notes?: string | null
          uploaded_by: string
          url: string
        }
        Update: {
          appointment_id?: string
          created_at?: string
          id?: string
          media_type_id?: string
          notes?: string | null
          uploaded_by?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_attachments_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_attachments_media_type_id_fkey"
            columns: ["media_type_id"]
            isOneToOne: false
            referencedRelation: "media_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_audit_logs: {
        Row: {
          action_id: string
          appointment_id: string
          change_reason: string | null
          changed_by: string
          created_at: string
          from_agent_id: string | null
          from_status_id: string | null
          id: string
          new_record: Json | null
          old_record: Json | null
          to_agent_id: string | null
          to_status_id: string
        }
        Insert: {
          action_id: string
          appointment_id: string
          change_reason?: string | null
          changed_by: string
          created_at?: string
          from_agent_id?: string | null
          from_status_id?: string | null
          id?: string
          new_record?: Json | null
          old_record?: Json | null
          to_agent_id?: string | null
          to_status_id: string
        }
        Update: {
          action_id?: string
          appointment_id?: string
          change_reason?: string | null
          changed_by?: string
          created_at?: string
          from_agent_id?: string | null
          from_status_id?: string | null
          id?: string
          new_record?: Json | null
          old_record?: Json | null
          to_agent_id?: string | null
          to_status_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_audit_logs_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "appointment_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_from_agent_id_fkey"
            columns: ["from_agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_from_status_id_fkey"
            columns: ["from_status_id"]
            isOneToOne: false
            referencedRelation: "appointment_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_to_agent_id_fkey"
            columns: ["to_agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_audit_logs_to_status_id_fkey"
            columns: ["to_status_id"]
            isOneToOne: false
            referencedRelation: "appointment_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_categories: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      appointment_failures: {
        Row: {
          appointment_id: string
          created_at: string
          id: string
          reason_text: string
          reason_type: string
          reported_by: string
        }
        Insert: {
          appointment_id: string
          created_at?: string
          id?: string
          reason_text: string
          reason_type: string
          reported_by: string
        }
        Update: {
          appointment_id?: string
          created_at?: string
          id?: string
          reason_text?: string
          reason_type?: string
          reported_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_failures_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_failures_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_priority_types: {
        Row: {
          id: string
          type_ar: string
          type_en: string
        }
        Insert: {
          id: string
          type_ar: string
          type_en: string
        }
        Update: {
          id?: string
          type_ar?: string
          type_en?: string
        }
        Relationships: []
      }
      appointment_qa_reviews: {
        Row: {
          appointment_id: string
          created_at: string
          feedback_notes: string | null
          id: string
          manager_id: string
          passed: boolean
          rating: number
        }
        Insert: {
          appointment_id: string
          created_at?: string
          feedback_notes?: string | null
          id?: string
          manager_id: string
          passed?: boolean
          rating: number
        }
        Update: {
          appointment_id?: string
          created_at?: string
          feedback_notes?: string | null
          id?: string
          manager_id?: string
          passed?: boolean
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "appointment_qa_reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_qa_reviews_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      appointment_types: {
        Row: {
          category_id: string
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          category_id: string
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          category_id?: string
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_types_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "appointment_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          actual_end: string | null
          actual_start: string | null
          agent_arrival_time: string | null
          agent_id: string | null
          city_id: string | null
          country_id: string | null
          created_at: string
          creator_id: string | null
          customer_arrival_time: string | null
          customer_id: string | null
          id: string
          neighborhood_id: string | null
          notes: string | null
          priority: string | null
          property_id: string | null
          rescheduled_to_id: string | null
          scheduled_end: string
          scheduled_start: string
          status_id: string
          street_id: string | null
          target_coordinates: unknown
          type_id: string
          updated_at: string
        }
        Insert: {
          actual_end?: string | null
          actual_start?: string | null
          agent_arrival_time?: string | null
          agent_id?: string | null
          city_id?: string | null
          country_id?: string | null
          created_at?: string
          creator_id?: string | null
          customer_arrival_time?: string | null
          customer_id?: string | null
          id?: string
          neighborhood_id?: string | null
          notes?: string | null
          priority?: string | null
          property_id?: string | null
          rescheduled_to_id?: string | null
          scheduled_end: string
          scheduled_start: string
          status_id?: string
          street_id?: string | null
          target_coordinates?: unknown
          type_id: string
          updated_at?: string
        }
        Update: {
          actual_end?: string | null
          actual_start?: string | null
          agent_arrival_time?: string | null
          agent_id?: string | null
          city_id?: string | null
          country_id?: string | null
          created_at?: string
          creator_id?: string | null
          customer_arrival_time?: string | null
          customer_id?: string | null
          id?: string
          neighborhood_id?: string | null
          notes?: string | null
          priority?: string | null
          property_id?: string | null
          rescheduled_to_id?: string | null
          scheduled_end?: string
          scheduled_start?: string
          status_id?: string
          street_id?: string | null
          target_coordinates?: unknown
          type_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_neighborhood_id_fkey"
            columns: ["neighborhood_id"]
            isOneToOne: false
            referencedRelation: "neighborhoods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_priority_fkey"
            columns: ["priority"]
            isOneToOne: false
            referencedRelation: "appointment_priority_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_rescheduled_to_id_fkey"
            columns: ["rescheduled_to_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "appointment_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "appointment_types"
            referencedColumns: ["id"]
          },
        ]
      }
      cheque_details: {
        Row: {
          account_holder_name: string
          back_image_url: string | null
          bank_name: string
          bounce_reason: string | null
          cheque_number: string
          created_at: string
          date_written_on_cheque: string
          front_image_url: string
          payment_id: string
        }
        Insert: {
          account_holder_name: string
          back_image_url?: string | null
          bank_name: string
          bounce_reason?: string | null
          cheque_number: string
          created_at?: string
          date_written_on_cheque: string
          front_image_url: string
          payment_id: string
        }
        Update: {
          account_holder_name?: string
          back_image_url?: string | null
          bank_name?: string
          bounce_reason?: string | null
          cheque_number?: string
          created_at?: string
          date_written_on_cheque?: string
          front_image_url?: string
          payment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cheque_details_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          city_ar: string
          city_en: string
          country_id: string
          id: string
        }
        Insert: {
          city_ar: string
          city_en: string
          country_id: string
          id: string
        }
        Update: {
          city_ar?: string
          city_en?: string
          country_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cities_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_attachments: {
        Row: {
          contract_id: string
          created_at: string
          document_type: string
          id: string
          notes: string | null
          uploaded_by: string
          url: string
        }
        Insert: {
          contract_id: string
          created_at?: string
          document_type: string
          id?: string
          notes?: string | null
          uploaded_by: string
          url: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          document_type?: string
          id?: string
          notes?: string | null
          uploaded_by?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_attachments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_audit_logs: {
        Row: {
          action: string
          change_reason: string | null
          changed_by: string
          contract_id: string
          created_at: string
          from_status_id: string | null
          id: string
          new_record: Json | null
          old_record: Json | null
          to_status_id: string | null
        }
        Insert: {
          action: string
          change_reason?: string | null
          changed_by: string
          contract_id: string
          created_at?: string
          from_status_id?: string | null
          id?: string
          new_record?: Json | null
          old_record?: Json | null
          to_status_id?: string | null
        }
        Update: {
          action?: string
          change_reason?: string | null
          changed_by?: string
          contract_id?: string
          created_at?: string
          from_status_id?: string | null
          id?: string
          new_record?: Json | null
          old_record?: Json | null
          to_status_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_audit_logs_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_audit_logs_from_status_id_fkey"
            columns: ["from_status_id"]
            isOneToOne: false
            referencedRelation: "contract_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_audit_logs_to_status_id_fkey"
            columns: ["to_status_id"]
            isOneToOne: false
            referencedRelation: "contract_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_commission_tiers: {
        Row: {
          fixed_amount: number | null
          id: string
          name_ar: string
          name_en: string
          payment_frequency_id: string
          percentage_rate: number
        }
        Insert: {
          fixed_amount?: number | null
          id: string
          name_ar: string
          name_en: string
          payment_frequency_id: string
          percentage_rate: number
        }
        Update: {
          fixed_amount?: number | null
          id?: string
          name_ar?: string
          name_en?: string
          payment_frequency_id?: string
          percentage_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "contract_commission_tiers_payment_frequency_id_fkey"
            columns: ["payment_frequency_id"]
            isOneToOne: false
            referencedRelation: "property_payment_frequencies"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      contract_types: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          agent_id: string | null
          commission_amount: number
          commission_tier_id: string | null
          created_at: string
          customer_id: string
          end_date: string | null
          id: string
          internal_notes: string | null
          lease_length_id: string | null
          number_of_payments: number
          payment_frequency_id: string
          pricing_option_id: string | null
          property_id: string
          security_deposit_amount: number | null
          signed_at: string | null
          start_date: string
          status_id: string
          terms_and_conditions: string | null
          total_financial_amount: number
          type_id: string
          updated_at: string
        }
        Insert: {
          agent_id?: string | null
          commission_amount?: number
          commission_tier_id?: string | null
          created_at?: string
          customer_id: string
          end_date?: string | null
          id?: string
          internal_notes?: string | null
          lease_length_id?: string | null
          number_of_payments?: number
          payment_frequency_id: string
          pricing_option_id?: string | null
          property_id: string
          security_deposit_amount?: number | null
          signed_at?: string | null
          start_date: string
          status_id?: string
          terms_and_conditions?: string | null
          total_financial_amount: number
          type_id: string
          updated_at?: string
        }
        Update: {
          agent_id?: string | null
          commission_amount?: number
          commission_tier_id?: string | null
          created_at?: string
          customer_id?: string
          end_date?: string | null
          id?: string
          internal_notes?: string | null
          lease_length_id?: string | null
          number_of_payments?: number
          payment_frequency_id?: string
          pricing_option_id?: string | null
          property_id?: string
          security_deposit_amount?: number | null
          signed_at?: string | null
          start_date?: string
          status_id?: string
          terms_and_conditions?: string | null
          total_financial_amount?: number
          type_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_commission_tier_id_fkey"
            columns: ["commission_tier_id"]
            isOneToOne: false
            referencedRelation: "contract_commission_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_lease_length_id_fkey"
            columns: ["lease_length_id"]
            isOneToOne: false
            referencedRelation: "property_lease_lengths"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_payment_frequency_id_fkey"
            columns: ["payment_frequency_id"]
            isOneToOne: false
            referencedRelation: "property_payment_frequencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_pricing_option_id_fkey"
            columns: ["pricing_option_id"]
            isOneToOne: false
            referencedRelation: "property_pricing_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "contract_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "contract_types"
            referencedColumns: ["id"]
          },
        ]
      }
      countries: {
        Row: {
          country_ar: string
          country_en: string
          id: string
        }
        Insert: {
          country_ar: string
          country_en: string
          id: string
        }
        Update: {
          country_ar?: string
          country_en?: string
          id?: string
        }
        Relationships: []
      }
      device_platforms: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      feedback_audit_logs: {
        Row: {
          changed_by: string
          created_at: string
          feedback_id: string
          id: string
          new_status_id: string
          old_status_id: string | null
        }
        Insert: {
          changed_by: string
          created_at?: string
          feedback_id: string
          id?: string
          new_status_id: string
          old_status_id?: string | null
        }
        Update: {
          changed_by?: string
          created_at?: string
          feedback_id?: string
          id?: string
          new_status_id?: string
          old_status_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feedback_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_audit_logs_feedback_id_fkey"
            columns: ["feedback_id"]
            isOneToOne: false
            referencedRelation: "property_feedbacks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_audit_logs_new_status_id_fkey"
            columns: ["new_status_id"]
            isOneToOne: false
            referencedRelation: "property_feedback_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_audit_logs_old_status_id_fkey"
            columns: ["old_status_id"]
            isOneToOne: false
            referencedRelation: "property_feedback_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_actions: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      inventory_asset_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      inventory_assets: {
        Row: {
          assigned_to_id: string | null
          created_at: string
          deployed_to_property_id: string | null
          id: string
          internal_barcode: string | null
          model_id: string
          purchase_date: string | null
          purchase_price: number | null
          serial_number: string | null
          status_id: string
          updated_at: string
          warranty_expiration_date: string | null
        }
        Insert: {
          assigned_to_id?: string | null
          created_at?: string
          deployed_to_property_id?: string | null
          id?: string
          internal_barcode?: string | null
          model_id: string
          purchase_date?: string | null
          purchase_price?: number | null
          serial_number?: string | null
          status_id?: string
          updated_at?: string
          warranty_expiration_date?: string | null
        }
        Update: {
          assigned_to_id?: string | null
          created_at?: string
          deployed_to_property_id?: string | null
          id?: string
          internal_barcode?: string | null
          model_id?: string
          purchase_date?: string | null
          purchase_price?: number | null
          serial_number?: string | null
          status_id?: string
          updated_at?: string
          warranty_expiration_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_assets_assigned_to_id_fkey"
            columns: ["assigned_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_assets_deployed_to_property_id_fkey"
            columns: ["deployed_to_property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_assets_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "inventory_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_assets_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "inventory_asset_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_audit_logs: {
        Row: {
          action_id: string
          asset_id: string
          changed_by: string
          created_at: string
          from_assigned_to_id: string | null
          from_property_id: string | null
          from_status_id: string | null
          id: string
          notes: string | null
          to_assigned_to_id: string | null
          to_property_id: string | null
          to_status_id: string | null
        }
        Insert: {
          action_id: string
          asset_id: string
          changed_by: string
          created_at?: string
          from_assigned_to_id?: string | null
          from_property_id?: string | null
          from_status_id?: string | null
          id?: string
          notes?: string | null
          to_assigned_to_id?: string | null
          to_property_id?: string | null
          to_status_id?: string | null
        }
        Update: {
          action_id?: string
          asset_id?: string
          changed_by?: string
          created_at?: string
          from_assigned_to_id?: string | null
          from_property_id?: string | null
          from_status_id?: string | null
          id?: string
          notes?: string | null
          to_assigned_to_id?: string | null
          to_property_id?: string | null
          to_status_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_audit_logs_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "inventory_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "inventory_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_from_assigned_to_id_fkey"
            columns: ["from_assigned_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_from_property_id_fkey"
            columns: ["from_property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_from_status_id_fkey"
            columns: ["from_status_id"]
            isOneToOne: false
            referencedRelation: "inventory_asset_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_to_assigned_to_id_fkey"
            columns: ["to_assigned_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_to_property_id_fkey"
            columns: ["to_property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_logs_to_status_id_fkey"
            columns: ["to_status_id"]
            isOneToOne: false
            referencedRelation: "inventory_asset_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_categories: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      inventory_models: {
        Row: {
          brand: string
          category_id: string
          created_at: string
          description: string | null
          id: string
          is_consumable: boolean
          model_name: string
          updated_at: string
        }
        Insert: {
          brand: string
          category_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_consumable?: boolean
          model_name: string
          updated_at?: string
        }
        Update: {
          brand?: string
          category_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_consumable?: boolean
          model_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_models_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "inventory_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_audit_logs: {
        Row: {
          action: string
          changed_by: string
          created_at: string
          id: string
          invoice_id: string
          new_record: Json | null
          old_record: Json | null
        }
        Insert: {
          action: string
          changed_by: string
          created_at?: string
          id?: string
          invoice_id: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Update: {
          action?: string
          changed_by?: string
          created_at?: string
          id?: string
          invoice_id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_audit_logs_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      invoice_types: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount_due: number
          amount_paid: number
          billed_to_id: string
          contract_id: string
          created_at: string
          due_date: string
          id: string
          notes: string | null
          payable_to_id: string
          reference_number: string
          status_id: string
          type_id: string
          updated_at: string
        }
        Insert: {
          amount_due: number
          amount_paid?: number
          billed_to_id: string
          contract_id: string
          created_at?: string
          due_date: string
          id?: string
          notes?: string | null
          payable_to_id: string
          reference_number: string
          status_id?: string
          type_id: string
          updated_at?: string
        }
        Update: {
          amount_due?: number
          amount_paid?: number
          billed_to_id?: string
          contract_id?: string
          created_at?: string
          due_date?: string
          id?: string
          notes?: string | null
          payable_to_id?: string
          reference_number?: string
          status_id?: string
          type_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_billed_to_id_fkey"
            columns: ["billed_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_payable_to_id_fkey"
            columns: ["payable_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "invoice_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "invoice_types"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_access_codes: {
        Row: {
          appointment_id: string | null
          assigned_to_id: string | null
          code_name: string
          created_at: string
          device_id: string
          external_code_id: string | null
          id: string
          pin_code: string
          status_id: string
          updated_at: string
          valid_from: string
          valid_until: string | null
        }
        Insert: {
          appointment_id?: string | null
          assigned_to_id?: string | null
          code_name: string
          created_at?: string
          device_id: string
          external_code_id?: string | null
          id?: string
          pin_code: string
          status_id?: string
          updated_at?: string
          valid_from: string
          valid_until?: string | null
        }
        Update: {
          appointment_id?: string | null
          assigned_to_id?: string | null
          code_name?: string
          created_at?: string
          device_id?: string
          external_code_id?: string | null
          id?: string
          pin_code?: string
          status_id?: string
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "iot_access_codes_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_access_codes_assigned_to_id_fkey"
            columns: ["assigned_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_access_codes_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "property_iot_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_access_codes_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "iot_code_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_code_audit_logs: {
        Row: {
          action_id: string
          changed_by: string | null
          code_id: string
          created_at: string
          id: string
          new_record: Json | null
          old_record: Json | null
        }
        Insert: {
          action_id: string
          changed_by?: string | null
          code_id: string
          created_at?: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Update: {
          action_id?: string
          changed_by?: string | null
          code_id?: string
          created_at?: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "iot_code_audit_logs_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "iot_log_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_code_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_code_audit_logs_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "iot_access_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_code_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      iot_device_audit_logs: {
        Row: {
          action_id: string
          changed_by: string | null
          created_at: string
          device_id: string
          id: string
          new_record: Json | null
          old_record: Json | null
        }
        Insert: {
          action_id: string
          changed_by?: string | null
          created_at?: string
          device_id: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Update: {
          action_id?: string
          changed_by?: string | null
          created_at?: string
          device_id?: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "iot_device_audit_logs_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "iot_log_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_device_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_device_audit_logs_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "property_iot_devices"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_device_roles: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      iot_event_types: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      iot_events: {
        Row: {
          appointment_id: string | null
          created_at: string
          device_id: string
          event_type_id: string
          external_event_id: string | null
          id: string
          payload: Json | null
          profile_id: string | null
          property_id: string
          unlock_method_id: string | null
        }
        Insert: {
          appointment_id?: string | null
          created_at?: string
          device_id: string
          event_type_id: string
          external_event_id?: string | null
          id?: string
          payload?: Json | null
          profile_id?: string | null
          property_id: string
          unlock_method_id?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          device_id?: string
          event_type_id?: string
          external_event_id?: string | null
          id?: string
          payload?: Json | null
          profile_id?: string | null
          property_id?: string
          unlock_method_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "iot_events_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_events_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "property_iot_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_events_event_type_id_fkey"
            columns: ["event_type_id"]
            isOneToOne: false
            referencedRelation: "iot_event_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_events_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_events_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "iot_events_unlock_method_id_fkey"
            columns: ["unlock_method_id"]
            isOneToOne: false
            referencedRelation: "iot_unlock_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_log_actions: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      iot_providers: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      iot_unlock_methods: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      media_types: {
        Row: {
          id: string
          type_ar: string
          type_en: string
        }
        Insert: {
          id: string
          type_ar: string
          type_en: string
        }
        Update: {
          id?: string
          type_ar?: string
          type_en?: string
        }
        Relationships: []
      }
      neighborhoods: {
        Row: {
          city_id: string
          id: string
          neighborhood_ar: string
          neighborhood_en: string
          zone_id: string | null
        }
        Insert: {
          city_id: string
          id: string
          neighborhood_ar: string
          neighborhood_en: string
          zone_id?: string | null
        }
        Update: {
          city_id?: string
          id?: string
          neighborhood_ar?: string
          neighborhood_en?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "neighborhoods_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "neighborhoods_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_channels: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      notification_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      notification_types: {
        Row: {
          id: string
          is_critical: boolean
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          is_critical?: boolean
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          is_critical?: boolean
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body_ar: string
          body_en: string
          channel_id: string
          created_at: string
          error_log: string | null
          id: string
          read_at: string | null
          related_appointment_id: string | null
          related_contract_id: string | null
          related_property_id: string | null
          routing_payload: Json | null
          status_id: string
          title_ar: string
          title_en: string
          type_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          body_ar: string
          body_en: string
          channel_id: string
          created_at?: string
          error_log?: string | null
          id?: string
          read_at?: string | null
          related_appointment_id?: string | null
          related_contract_id?: string | null
          related_property_id?: string | null
          routing_payload?: Json | null
          status_id?: string
          title_ar: string
          title_en: string
          type_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body_ar?: string
          body_en?: string
          channel_id?: string
          created_at?: string
          error_log?: string | null
          id?: string
          read_at?: string | null
          related_appointment_id?: string | null
          related_contract_id?: string | null
          related_property_id?: string | null
          routing_payload?: Json | null
          status_id?: string
          title_ar?: string
          title_en?: string
          type_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "notification_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_related_appointment_id_fkey"
            columns: ["related_appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_related_contract_id_fkey"
            columns: ["related_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_related_property_id_fkey"
            columns: ["related_property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "notification_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "notification_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_audit_logs: {
        Row: {
          action: string
          changed_by: string
          created_at: string
          from_status_id: string | null
          id: string
          notes: string | null
          payment_id: string
          to_status_id: string | null
        }
        Insert: {
          action: string
          changed_by: string
          created_at?: string
          from_status_id?: string | null
          id?: string
          notes?: string | null
          payment_id: string
          to_status_id?: string | null
        }
        Update: {
          action?: string
          changed_by?: string
          created_at?: string
          from_status_id?: string | null
          id?: string
          notes?: string | null
          payment_id?: string
          to_status_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_audit_logs_from_status_id_fkey"
            columns: ["from_status_id"]
            isOneToOne: false
            referencedRelation: "payment_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_audit_logs_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_audit_logs_to_status_id_fkey"
            columns: ["to_status_id"]
            isOneToOne: false
            referencedRelation: "payment_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_methods: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      payment_statuses: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          cleared_at: string | null
          created_at: string
          id: string
          invoice_id: string
          logged_by_id: string | null
          method_id: string
          receipt_doc_url: string | null
          reference_number: string | null
          status_id: string
          transaction_date: string
          updated_at: string
        }
        Insert: {
          amount: number
          cleared_at?: string | null
          created_at?: string
          id?: string
          invoice_id: string
          logged_by_id?: string | null
          method_id: string
          receipt_doc_url?: string | null
          reference_number?: string | null
          status_id?: string
          transaction_date?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          cleared_at?: string | null
          created_at?: string
          id?: string
          invoice_id?: string
          logged_by_id?: string | null
          method_id?: string
          receipt_doc_url?: string | null
          reference_number?: string | null
          status_id?: string
          transaction_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_logged_by_id_fkey"
            columns: ["logged_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_method_id_fkey"
            columns: ["method_id"]
            isOneToOne: false
            referencedRelation: "payment_methods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "payment_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_kyc_records: {
        Row: {
          created_at: string
          id: string
          kyc_verification_status: string
          profile_id: string
          veriff_session: string | null
          verified_at: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          kyc_verification_status: string
          profile_id: string
          veriff_session?: string | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          kyc_verification_status?: string
          profile_id?: string
          veriff_session?: string | null
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_kyc_records_kyc_verification_status_fkey"
            columns: ["kyc_verification_status"]
            isOneToOne: false
            referencedRelation: "profile_verification_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_kyc_records_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_ncr_records: {
        Row: {
          created_at: string
          id: string
          ncr_doc_url: string | null
          procured_by: string | null
          profile_id: string
          status_id: string
          verified_at: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          ncr_doc_url?: string | null
          procured_by?: string | null
          profile_id: string
          status_id: string
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ncr_doc_url?: string | null
          procured_by?: string | null
          profile_id?: string
          status_id?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_ncr_records_procured_by_fkey"
            columns: ["procured_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_ncr_records_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_ncr_records_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "profile_verification_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_role_changes: {
        Row: {
          changed_at: string | null
          changed_by: string | null
          created_at: string | null
          from_type_id: string | null
          id: string
          profile_id: string
          reason: string | null
          to_type_id: string
        }
        Insert: {
          changed_at?: string | null
          changed_by?: string | null
          created_at?: string | null
          from_type_id?: string | null
          id?: string
          profile_id: string
          reason?: string | null
          to_type_id: string
        }
        Update: {
          changed_at?: string | null
          changed_by?: string | null
          created_at?: string | null
          from_type_id?: string | null
          id?: string
          profile_id?: string
          reason?: string | null
          to_type_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_role_changes_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_role_changes_from_type_id_fkey"
            columns: ["from_type_id"]
            isOneToOne: false
            referencedRelation: "profile_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_role_changes_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_role_changes_to_type_id_fkey"
            columns: ["to_type_id"]
            isOneToOne: false
            referencedRelation: "profile_types"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_statuses: {
        Row: {
          id: string
          status_ar: string
          status_en: string
        }
        Insert: {
          id: string
          status_ar: string
          status_en: string
        }
        Update: {
          id?: string
          status_ar?: string
          status_en?: string
        }
        Relationships: []
      }
      profile_types: {
        Row: {
          id: string
          type_ar: string
          type_en: string
        }
        Insert: {
          id: string
          type_ar: string
          type_en: string
        }
        Update: {
          id?: string
          type_ar?: string
          type_en?: string
        }
        Relationships: []
      }
      profile_verification_statuses: {
        Row: {
          id: string
          status_ar: string
          status_en: string
        }
        Insert: {
          id: string
          status_ar: string
          status_en: string
        }
        Update: {
          id?: string
          status_ar?: string
          status_en?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          battery_percent: number | null
          created_at: string
          full_name: string | null
          id: string
          last_location: unknown
          last_location_update: string | null
          manager_id: string | null
          phone: string
          signal_bars: number | null
          status_id: string
          type_id: string
          updated_at: string
        }
        Insert: {
          battery_percent?: number | null
          created_at?: string
          full_name?: string | null
          id?: string
          last_location?: unknown
          last_location_update?: string | null
          manager_id?: string | null
          phone: string
          signal_bars?: number | null
          status_id: string
          type_id: string
          updated_at?: string
        }
        Update: {
          battery_percent?: number | null
          created_at?: string
          full_name?: string | null
          id?: string
          last_location?: unknown
          last_location_update?: string | null
          manager_id?: string | null
          phone?: string
          signal_bars?: number | null
          status_id?: string
          type_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "profile_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "profile_types"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          age_range_id: string
          asking_price: number
          available_from: string | null
          bathrooms: number
          bedrooms: number
          city_id: string | null
          coordinates: unknown
          country_id: string | null
          created_at: string
          favorite_count: number
          id: string
          neighborhood_id: string | null
          notes: string | null
          owner_id: string
          recorded_by: string
          size_sqm: number
          status_id: string
          street_id: string | null
          type_id: string
          updated_at: string
          view_count: number
        }
        Insert: {
          age_range_id: string
          asking_price: number
          available_from?: string | null
          bathrooms: number
          bedrooms: number
          city_id?: string | null
          coordinates?: unknown
          country_id?: string | null
          created_at?: string
          favorite_count?: number
          id?: string
          neighborhood_id?: string | null
          notes?: string | null
          owner_id: string
          recorded_by: string
          size_sqm: number
          status_id: string
          street_id?: string | null
          type_id: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          age_range_id?: string
          asking_price?: number
          available_from?: string | null
          bathrooms?: number
          bedrooms?: number
          city_id?: string | null
          coordinates?: unknown
          country_id?: string | null
          created_at?: string
          favorite_count?: number
          id?: string
          neighborhood_id?: string | null
          notes?: string | null
          owner_id?: string
          recorded_by?: string
          size_sqm?: number
          status_id?: string
          street_id?: string | null
          type_id?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "properties_age_range_id_fkey"
            columns: ["age_range_id"]
            isOneToOne: false
            referencedRelation: "property_age_ranges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_neighborhood_id_fkey"
            columns: ["neighborhood_id"]
            isOneToOne: false
            referencedRelation: "neighborhoods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "property_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "property_types"
            referencedColumns: ["id"]
          },
        ]
      }
      property_age_ranges: {
        Row: {
          id: string
          range_ar: string
          range_en: string
          sort_order: number
        }
        Insert: {
          id: string
          range_ar: string
          range_en: string
          sort_order: number
        }
        Update: {
          id?: string
          range_ar?: string
          range_en?: string
          sort_order?: number
        }
        Relationships: []
      }
      property_amenities: {
        Row: {
          amenity_ar: string
          amenity_en: string
          badge_background_color: string | null
          badge_text_color: string | null
          id: string
          is_badge: boolean
        }
        Insert: {
          amenity_ar: string
          amenity_en: string
          badge_background_color?: string | null
          badge_text_color?: string | null
          id: string
          is_badge?: boolean
        }
        Update: {
          amenity_ar?: string
          amenity_en?: string
          badge_background_color?: string | null
          badge_text_color?: string | null
          id?: string
          is_badge?: boolean
        }
        Relationships: []
      }
      property_amenity_links: {
        Row: {
          amenity_id: string
          created_at: string
          property_id: string
        }
        Insert: {
          amenity_id: string
          created_at?: string
          property_id: string
        }
        Update: {
          amenity_id?: string
          created_at?: string
          property_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_amenity_links_amenity_id_fkey"
            columns: ["amenity_id"]
            isOneToOne: false
            referencedRelation: "property_amenities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_amenity_links_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_attachments: {
        Row: {
          created_at: string
          display_order: number
          id: string
          media_type_id: string
          property_id: string
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          media_type_id: string
          property_id: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          media_type_id?: string
          property_id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_attachments_media_type_id_fkey"
            columns: ["media_type_id"]
            isOneToOne: false
            referencedRelation: "media_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_attachments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_feedback_statuses: {
        Row: {
          id: string
          status_ar: string
          status_en: string
        }
        Insert: {
          id: string
          status_ar: string
          status_en: string
        }
        Update: {
          id?: string
          status_ar?: string
          status_en?: string
        }
        Relationships: []
      }
      property_feedbacks: {
        Row: {
          comment: string | null
          created_at: string
          customer_id: string
          id: string
          property_id: string
          rating: number
          status_id: string
          task_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          customer_id: string
          id?: string
          property_id: string
          rating: number
          status_id?: string
          task_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          property_id?: string
          rating?: number
          status_id?: string
          task_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_feedbacks_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_feedbacks_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_feedbacks_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "property_feedback_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      property_iot_devices: {
        Row: {
          battery_level: number | null
          created_at: string
          external_device_id: string | null
          id: string
          inventory_asset_id: string
          ip_address: string | null
          is_online: boolean
          last_seen_at: string | null
          mac_address: string | null
          parent_gateway_id: string | null
          property_id: string
          provider_id: string | null
          role_id: string
          updated_at: string
        }
        Insert: {
          battery_level?: number | null
          created_at?: string
          external_device_id?: string | null
          id?: string
          inventory_asset_id: string
          ip_address?: string | null
          is_online?: boolean
          last_seen_at?: string | null
          mac_address?: string | null
          parent_gateway_id?: string | null
          property_id: string
          provider_id?: string | null
          role_id: string
          updated_at?: string
        }
        Update: {
          battery_level?: number | null
          created_at?: string
          external_device_id?: string | null
          id?: string
          inventory_asset_id?: string
          ip_address?: string | null
          is_online?: boolean
          last_seen_at?: string | null
          mac_address?: string | null
          parent_gateway_id?: string | null
          property_id?: string
          provider_id?: string | null
          role_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_iot_devices_inventory_asset_id_fkey"
            columns: ["inventory_asset_id"]
            isOneToOne: true
            referencedRelation: "inventory_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_iot_devices_parent_gateway_id_fkey"
            columns: ["parent_gateway_id"]
            isOneToOne: false
            referencedRelation: "property_iot_devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_iot_devices_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_iot_devices_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "iot_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_iot_devices_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "iot_device_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      property_lease_lengths: {
        Row: {
          id: string
          months_duration: number | null
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          months_duration?: number | null
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          months_duration?: number | null
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      property_listing_types: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      property_payment_frequencies: {
        Row: {
          id: string
          months_interval: number
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          months_interval: number
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          months_interval?: number
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      property_pricing_options: {
        Row: {
          created_at: string
          id: string
          payment_frequency_id: string
          price: number
          property_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          payment_frequency_id: string
          price: number
          property_id: string
        }
        Update: {
          created_at?: string
          id?: string
          payment_frequency_id?: string
          price?: number
          property_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_pricing_options_payment_frequency_id_fkey"
            columns: ["payment_frequency_id"]
            isOneToOne: false
            referencedRelation: "property_payment_frequencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_pricing_options_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_statuses: {
        Row: {
          id: string
          status_ar: string
          status_en: string
        }
        Insert: {
          id: string
          status_ar: string
          status_en: string
        }
        Update: {
          id?: string
          status_ar?: string
          status_en?: string
        }
        Relationships: []
      }
      property_terms: {
        Row: {
          created_at: string
          id: string
          is_families_only: boolean
          is_pets_allowed: boolean
          is_students_allowed: boolean
          lease_length_id: string | null
          listing_type_id: string | null
          max_occupancy: number
          property_id: string
          security_deposit: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_families_only?: boolean
          is_pets_allowed?: boolean
          is_students_allowed?: boolean
          lease_length_id?: string | null
          listing_type_id?: string | null
          max_occupancy?: number
          property_id: string
          security_deposit?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          is_families_only?: boolean
          is_pets_allowed?: boolean
          is_students_allowed?: boolean
          lease_length_id?: string | null
          listing_type_id?: string | null
          max_occupancy?: number
          property_id?: string
          security_deposit?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "property_terms_lease_length_id_fkey"
            columns: ["lease_length_id"]
            isOneToOne: false
            referencedRelation: "property_lease_lengths"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_terms_listing_type_id_fkey"
            columns: ["listing_type_id"]
            isOneToOne: false
            referencedRelation: "property_listing_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_terms_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: true
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_types: {
        Row: {
          id: string
          type_ar: string
          type_en: string
        }
        Insert: {
          id: string
          type_ar: string
          type_en: string
        }
        Update: {
          id?: string
          type_ar?: string
          type_en?: string
        }
        Relationships: []
      }
      smart_banner_actions: {
        Row: {
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          id: string
          name_ar: string
          name_en: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      smart_banner_audit_logs: {
        Row: {
          action_id: string
          banner_id: string
          changed_by: string | null
          created_at: string
          id: string
          new_record: Json | null
          old_record: Json | null
        }
        Insert: {
          action_id: string
          banner_id: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Update: {
          action_id?: string
          banner_id?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_record?: Json | null
          old_record?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_banner_audit_logs_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "smart_banner_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_banner_audit_logs_banner_id_fkey"
            columns: ["banner_id"]
            isOneToOne: false
            referencedRelation: "smart_banners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_banner_audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_banners: {
        Row: {
          created_at: string
          deployed_property_id: string | null
          external_link_id: string
          id: string
          inventory_asset_id: string
          is_active: boolean
          listing_type_id: string
          printed_headline: string | null
          printed_paragraph: string | null
          provider_id: string
          qr_code_url: string | null
          redirection_url: string | null
          short_url: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          deployed_property_id?: string | null
          external_link_id: string
          id?: string
          inventory_asset_id: string
          is_active?: boolean
          listing_type_id: string
          printed_headline?: string | null
          printed_paragraph?: string | null
          provider_id?: string
          qr_code_url?: string | null
          redirection_url?: string | null
          short_url: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deployed_property_id?: string | null
          external_link_id?: string
          id?: string
          inventory_asset_id?: string
          is_active?: boolean
          listing_type_id?: string
          printed_headline?: string | null
          printed_paragraph?: string | null
          provider_id?: string
          qr_code_url?: string | null
          redirection_url?: string | null
          short_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "smart_banners_deployed_property_id_fkey"
            columns: ["deployed_property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_banners_inventory_asset_id_fkey"
            columns: ["inventory_asset_id"]
            isOneToOne: true
            referencedRelation: "inventory_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_banners_listing_type_id_fkey"
            columns: ["listing_type_id"]
            isOneToOne: false
            referencedRelation: "property_listing_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_banners_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "iot_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      spatial_ref_sys: {
        Row: {
          auth_name: string | null
          auth_srid: number | null
          proj4text: string | null
          srid: number
          srtext: string | null
        }
        Insert: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid: number
          srtext?: string | null
        }
        Update: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid?: number
          srtext?: string | null
        }
        Relationships: []
      }
      streets: {
        Row: {
          id: string
          neighborhood_id: string
          street_ar: string
          street_en: string
        }
        Insert: {
          id: string
          neighborhood_id: string
          street_ar: string
          street_en: string
        }
        Update: {
          id?: string
          neighborhood_id?: string
          street_ar?: string
          street_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "streets_neighborhood_id_fkey"
            columns: ["neighborhood_id"]
            isOneToOne: false
            referencedRelation: "neighborhoods"
            referencedColumns: ["id"]
          },
        ]
      }
      user_devices: {
        Row: {
          app_version: string | null
          created_at: string
          device_model: string | null
          id: string
          is_active: boolean
          last_active_at: string
          platform_id: string
          push_token: string
          user_id: string
        }
        Insert: {
          app_version?: string | null
          created_at?: string
          device_model?: string | null
          id?: string
          is_active?: boolean
          last_active_at?: string
          platform_id: string
          push_token: string
          user_id: string
        }
        Update: {
          app_version?: string | null
          created_at?: string
          device_model?: string | null
          id?: string
          is_active?: boolean
          last_active_at?: string
          platform_id?: string
          push_token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_devices_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "device_platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_devices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorites: {
        Row: {
          created_at: string
          id: string
          property_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          property_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          property_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          channel_id: string
          id: string
          is_enabled: boolean
          type_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          channel_id: string
          id?: string
          is_enabled?: boolean
          type_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          channel_id?: string
          id?: string
          is_enabled?: boolean
          type_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_preferences_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "notification_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_notification_preferences_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "notification_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_recent_searches: {
        Row: {
          city_id: string | null
          id: string
          listing_type_id: string | null
          max_price: number | null
          min_bathrooms: number | null
          min_bedrooms: number | null
          min_price: number | null
          neighborhood_id: string | null
          searched_at: string
          user_id: string
        }
        Insert: {
          city_id?: string | null
          id?: string
          listing_type_id?: string | null
          max_price?: number | null
          min_bathrooms?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          neighborhood_id?: string | null
          searched_at?: string
          user_id: string
        }
        Update: {
          city_id?: string | null
          id?: string
          listing_type_id?: string | null
          max_price?: number | null
          min_bathrooms?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          neighborhood_id?: string | null
          searched_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_recent_searches_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_recent_searches_listing_type_id_fkey"
            columns: ["listing_type_id"]
            isOneToOne: false
            referencedRelation: "property_listing_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_recent_searches_neighborhood_id_fkey"
            columns: ["neighborhood_id"]
            isOneToOne: false
            referencedRelation: "neighborhoods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_recent_searches_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_recently_viewed_properties: {
        Row: {
          id: string
          property_id: string
          user_id: string
          viewed_at: string
        }
        Insert: {
          id?: string
          property_id: string
          user_id: string
          viewed_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          user_id?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_recently_viewed_properties_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_recently_viewed_properties_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_saved_searches: {
        Row: {
          city_id: string | null
          created_at: string
          id: string
          last_notified_at: string | null
          listing_type_id: string | null
          max_price: number | null
          min_bathrooms: number | null
          min_bedrooms: number | null
          min_price: number | null
          neighborhood_id: string | null
          notification_frequency: string | null
          search_title: string
          user_id: string
          wants_notifications: boolean
        }
        Insert: {
          city_id?: string | null
          created_at?: string
          id?: string
          last_notified_at?: string | null
          listing_type_id?: string | null
          max_price?: number | null
          min_bathrooms?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          neighborhood_id?: string | null
          notification_frequency?: string | null
          search_title: string
          user_id: string
          wants_notifications?: boolean
        }
        Update: {
          city_id?: string | null
          created_at?: string
          id?: string
          last_notified_at?: string | null
          listing_type_id?: string | null
          max_price?: number | null
          min_bathrooms?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          neighborhood_id?: string | null
          notification_frequency?: string | null
          search_title?: string
          user_id?: string
          wants_notifications?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "user_saved_searches_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_saved_searches_listing_type_id_fkey"
            columns: ["listing_type_id"]
            isOneToOne: false
            referencedRelation: "property_listing_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_saved_searches_neighborhood_id_fkey"
            columns: ["neighborhood_id"]
            isOneToOne: false
            referencedRelation: "neighborhoods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_saved_searches_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      zones: {
        Row: {
          id: string
          zone_ar: string
          zone_en: string
        }
        Insert: {
          id: string
          zone_ar: string
          zone_en: string
        }
        Update: {
          id?: string
          zone_ar?: string
          zone_en?: string
        }
        Relationships: []
      }
    }
    Views: {
      geography_columns: {
        Row: {
          coord_dimension: number | null
          f_geography_column: unknown
          f_table_catalog: unknown
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Relationships: []
      }
      geometry_columns: {
        Row: {
          coord_dimension: number | null
          f_geometry_column: unknown
          f_table_catalog: string | null
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Insert: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Update: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _postgis_deprecate: {
        Args: { newname: string; oldname: string; version: string }
        Returns: undefined
      }
      _postgis_index_extent: {
        Args: { col: string; tbl: unknown }
        Returns: unknown
      }
      _postgis_pgsql_version: { Args: never; Returns: string }
      _postgis_scripts_pgsql_version: { Args: never; Returns: string }
      _postgis_selectivity: {
        Args: { att_name: string; geom: unknown; mode?: string; tbl: unknown }
        Returns: number
      }
      _postgis_stats: {
        Args: { ""?: string; att_name: string; tbl: unknown }
        Returns: string
      }
      _st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_coveredby:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_covers:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_crosses: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      _st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_intersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      _st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      _st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      _st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_sortablehash: { Args: { geom: unknown }; Returns: number }
      _st_touches: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_voronoi: {
        Args: {
          clip?: unknown
          g1: unknown
          return_polygons?: boolean
          tolerance?: number
        }
        Returns: unknown
      }
      _st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      addauth: { Args: { "": string }; Returns: boolean }
      addgeometrycolumn:
      | {
        Args: {
          catalog_name: string
          column_name: string
          new_dim: number
          new_srid_in: number
          new_type: string
          schema_name: string
          table_name: string
          use_typmod?: boolean
        }
        Returns: string
      }
      | {
        Args: {
          column_name: string
          new_dim: number
          new_srid: number
          new_type: string
          schema_name: string
          table_name: string
          use_typmod?: boolean
        }
        Returns: string
      }
      | {
        Args: {
          column_name: string
          new_dim: number
          new_srid: number
          new_type: string
          table_name: string
          use_typmod?: boolean
        }
        Returns: string
      }
      current_profile: {
        Args: never
        Returns: {
          battery_percent: number | null
          created_at: string
          full_name: string | null
          id: string
          last_location: unknown
          last_location_update: string | null
          manager_id: string | null
          phone: string
          signal_bars: number | null
          status_id: string
          type_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      disablelongtransactions: { Args: never; Returns: string }
      dropgeometrycolumn:
      | {
        Args: {
          catalog_name: string
          column_name: string
          schema_name: string
          table_name: string
        }
        Returns: string
      }
      | {
        Args: {
          column_name: string
          schema_name: string
          table_name: string
        }
        Returns: string
      }
      | { Args: { column_name: string; table_name: string }; Returns: string }
      dropgeometrytable:
      | {
        Args: {
          catalog_name: string
          schema_name: string
          table_name: string
        }
        Returns: string
      }
      | { Args: { schema_name: string; table_name: string }; Returns: string }
      | { Args: { table_name: string }; Returns: string }
      enablelongtransactions: { Args: never; Returns: string }
      equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      geometry: { Args: { "": string }; Returns: unknown }
      geometry_above: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_below: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_cmp: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_contained_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_distance_box: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_distance_centroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_eq: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_ge: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_gt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_le: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_left: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_lt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overabove: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overbelow: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overleft: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overright: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_right: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_within: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geomfromewkt: { Args: { "": string }; Returns: unknown }
      get_properties_for_map: {
        Args: never
        Returns: {
          age_range_id: string
          asking_price: number
          available_from: string
          bathrooms: number
          bedrooms: number
          city_id: string
          country_id: string
          id: string
          location: Json
          neighborhood_id: string
          notes: string
          owner_name: string
          owner_phone: string
          size_sqm: number
          status_id: string
          thumbnail_url: string
          type_id: string
        }[]
      }
      gettransactionid: { Args: never; Returns: unknown }
      is_admin: { Args: never; Returns: boolean }
      is_customer: { Args: never; Returns: boolean }
      is_executive: { Args: never; Returns: boolean }
      is_phone_confirmed: { Args: never; Returns: boolean }
      is_role: { Args: { role_text: string }; Returns: boolean }
      is_staff: { Args: never; Returns: boolean }
      location:
      | {
        Args: { p: Database["public"]["Tables"]["profiles"]["Row"] }
        Returns: {
          error: true
        } & "Could not choose the best candidate function between: public.location(p => profiles), public.location(p => properties). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
      }
      | {
        Args: { p: Database["public"]["Tables"]["properties"]["Row"] }
        Returns: {
          error: true
        } & "Could not choose the best candidate function between: public.location(p => profiles), public.location(p => properties). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
      }
      longtransactionsenabled: { Args: never; Returns: boolean }
      populate_geometry_columns:
      | { Args: { tbl_oid: unknown; use_typmod?: boolean }; Returns: number }
      | { Args: { use_typmod?: boolean }; Returns: string }
      postgis_constraint_dims: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_srid: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_type: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: string
      }
      postgis_extensions_upgrade: { Args: never; Returns: string }
      postgis_full_version: { Args: never; Returns: string }
      postgis_geos_version: { Args: never; Returns: string }
      postgis_lib_build_date: { Args: never; Returns: string }
      postgis_lib_revision: { Args: never; Returns: string }
      postgis_lib_version: { Args: never; Returns: string }
      postgis_libjson_version: { Args: never; Returns: string }
      postgis_liblwgeom_version: { Args: never; Returns: string }
      postgis_libprotobuf_version: { Args: never; Returns: string }
      postgis_libxml_version: { Args: never; Returns: string }
      postgis_proj_version: { Args: never; Returns: string }
      postgis_scripts_build_date: { Args: never; Returns: string }
      postgis_scripts_installed: { Args: never; Returns: string }
      postgis_scripts_released: { Args: never; Returns: string }
      postgis_svn_version: { Args: never; Returns: string }
      postgis_type_name: {
        Args: {
          coord_dimension: number
          geomname: string
          use_new_name?: boolean
        }
        Returns: string
      }
      postgis_version: { Args: never; Returns: string }
      postgis_wagyu_version: { Args: never; Returns: string }
      st_3dclosestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3ddistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_3dlongestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmakebox: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmaxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dshortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_addpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_angle:
      | { Args: { line1: unknown; line2: unknown }; Returns: number }
      | {
        Args: { pt1: unknown; pt2: unknown; pt3: unknown; pt4?: unknown }
        Returns: number
      }
      st_area:
      | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
      | { Args: { "": string }; Returns: number }
      st_asencodedpolyline: {
        Args: { geom: unknown; nprecision?: number }
        Returns: string
      }
      st_asewkt: { Args: { "": string }; Returns: string }
      st_asgeojson:
      | {
        Args: { geog: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      | {
        Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      | {
        Args: {
          geom_column?: string
          maxdecimaldigits?: number
          pretty_bool?: boolean
          r: Record<string, unknown>
        }
        Returns: string
      }
      | { Args: { "": string }; Returns: string }
      st_asgml:
      | {
        Args: {
          geog: unknown
          id?: string
          maxdecimaldigits?: number
          nprefix?: string
          options?: number
        }
        Returns: string
      }
      | {
        Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      | { Args: { "": string }; Returns: string }
      | {
        Args: {
          geog: unknown
          id?: string
          maxdecimaldigits?: number
          nprefix?: string
          options?: number
          version: number
        }
        Returns: string
      }
      | {
        Args: {
          geom: unknown
          id?: string
          maxdecimaldigits?: number
          nprefix?: string
          options?: number
          version: number
        }
        Returns: string
      }
      st_askml:
      | {
        Args: { geog: unknown; maxdecimaldigits?: number; nprefix?: string }
        Returns: string
      }
      | {
        Args: { geom: unknown; maxdecimaldigits?: number; nprefix?: string }
        Returns: string
      }
      | { Args: { "": string }; Returns: string }
      st_aslatlontext: {
        Args: { geom: unknown; tmpl?: string }
        Returns: string
      }
      st_asmarc21: { Args: { format?: string; geom: unknown }; Returns: string }
      st_asmvtgeom: {
        Args: {
          bounds: unknown
          buffer?: number
          clip_geom?: boolean
          extent?: number
          geom: unknown
        }
        Returns: unknown
      }
      st_assvg:
      | {
        Args: { geog: unknown; maxdecimaldigits?: number; rel?: number }
        Returns: string
      }
      | {
        Args: { geom: unknown; maxdecimaldigits?: number; rel?: number }
        Returns: string
      }
      | { Args: { "": string }; Returns: string }
      st_astext: { Args: { "": string }; Returns: string }
      st_astwkb:
      | {
        Args: {
          geom: unknown
          prec?: number
          prec_m?: number
          prec_z?: number
          with_boxes?: boolean
          with_sizes?: boolean
        }
        Returns: string
      }
      | {
        Args: {
          geom: unknown[]
          ids: number[]
          prec?: number
          prec_m?: number
          prec_z?: number
          with_boxes?: boolean
          with_sizes?: boolean
        }
        Returns: string
      }
      st_asx3d: {
        Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      st_azimuth:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: number }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
      st_boundingdiagonal: {
        Args: { fits?: boolean; geom: unknown }
        Returns: unknown
      }
      st_buffer:
      | {
        Args: { geom: unknown; options?: string; radius: number }
        Returns: unknown
      }
      | {
        Args: { geom: unknown; quadsegs: number; radius: number }
        Returns: unknown
      }
      st_centroid: { Args: { "": string }; Returns: unknown }
      st_clipbybox2d: {
        Args: { box: unknown; geom: unknown }
        Returns: unknown
      }
      st_closestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_collect: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_concavehull: {
        Args: {
          param_allow_holes?: boolean
          param_geom: unknown
          param_pctconvex: number
        }
        Returns: unknown
      }
      st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_coorddim: { Args: { geometry: unknown }; Returns: number }
      st_coveredby:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_covers:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_crosses: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_curvetoline: {
        Args: { flags?: number; geom: unknown; tol?: number; toltype?: number }
        Returns: unknown
      }
      st_delaunaytriangles: {
        Args: { flags?: number; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_difference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_disjoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_distance:
      | {
        Args: { geog1: unknown; geog2: unknown; use_spheroid?: boolean }
        Returns: number
      }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
      st_distancesphere:
      | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
      | {
        Args: { geom1: unknown; geom2: unknown; radius: number }
        Returns: number
      }
      st_distancespheroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_expand:
      | { Args: { box: unknown; dx: number; dy: number }; Returns: unknown }
      | {
        Args: { box: unknown; dx: number; dy: number; dz?: number }
        Returns: unknown
      }
      | {
        Args: {
          dm?: number
          dx: number
          dy: number
          dz?: number
          geom: unknown
        }
        Returns: unknown
      }
      st_force3d: { Args: { geom: unknown; zvalue?: number }; Returns: unknown }
      st_force3dm: {
        Args: { geom: unknown; mvalue?: number }
        Returns: unknown
      }
      st_force3dz: {
        Args: { geom: unknown; zvalue?: number }
        Returns: unknown
      }
      st_force4d: {
        Args: { geom: unknown; mvalue?: number; zvalue?: number }
        Returns: unknown
      }
      st_generatepoints:
      | { Args: { area: unknown; npoints: number }; Returns: unknown }
      | {
        Args: { area: unknown; npoints: number; seed: number }
        Returns: unknown
      }
      st_geogfromtext: { Args: { "": string }; Returns: unknown }
      st_geographyfromtext: { Args: { "": string }; Returns: unknown }
      st_geohash:
      | { Args: { geog: unknown; maxchars?: number }; Returns: string }
      | { Args: { geom: unknown; maxchars?: number }; Returns: string }
      st_geomcollfromtext: { Args: { "": string }; Returns: unknown }
      st_geometricmedian: {
        Args: {
          fail_if_not_converged?: boolean
          g: unknown
          max_iter?: number
          tolerance?: number
        }
        Returns: unknown
      }
      st_geometryfromtext: { Args: { "": string }; Returns: unknown }
      st_geomfromewkt: { Args: { "": string }; Returns: unknown }
      st_geomfromgeojson:
      | { Args: { "": Json }; Returns: unknown }
      | { Args: { "": Json }; Returns: unknown }
      | { Args: { "": string }; Returns: unknown }
      st_geomfromgml: { Args: { "": string }; Returns: unknown }
      st_geomfromkml: { Args: { "": string }; Returns: unknown }
      st_geomfrommarc21: { Args: { marc21xml: string }; Returns: unknown }
      st_geomfromtext: { Args: { "": string }; Returns: unknown }
      st_gmltosql: { Args: { "": string }; Returns: unknown }
      st_hasarc: { Args: { geometry: unknown }; Returns: boolean }
      st_hausdorffdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_hexagon: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_hexagongrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_interpolatepoint: {
        Args: { line: unknown; point: unknown }
        Returns: number
      }
      st_intersection: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_intersects:
      | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_isvaliddetail: {
        Args: { flags?: number; geom: unknown }
        Returns: Database["public"]["CompositeTypes"]["valid_detail"]
        SetofOptions: {
          from: "*"
          to: "valid_detail"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      st_length:
      | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
      | { Args: { "": string }; Returns: number }
      st_letters: { Args: { font?: Json; letters: string }; Returns: unknown }
      st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      st_linefromencodedpolyline: {
        Args: { nprecision?: number; txtin: string }
        Returns: unknown
      }
      st_linefromtext: { Args: { "": string }; Returns: unknown }
      st_linelocatepoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_linetocurve: { Args: { geometry: unknown }; Returns: unknown }
      st_locatealong: {
        Args: { geometry: unknown; leftrightoffset?: number; measure: number }
        Returns: unknown
      }
      st_locatebetween: {
        Args: {
          frommeasure: number
          geometry: unknown
          leftrightoffset?: number
          tomeasure: number
        }
        Returns: unknown
      }
      st_locatebetweenelevations: {
        Args: { fromelevation: number; geometry: unknown; toelevation: number }
        Returns: unknown
      }
      st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makebox2d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makeline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makevalid: {
        Args: { geom: unknown; params: string }
        Returns: unknown
      }
      st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_minimumboundingcircle: {
        Args: { inputgeom: unknown; segs_per_quarter?: number }
        Returns: unknown
      }
      st_mlinefromtext: { Args: { "": string }; Returns: unknown }
      st_mpointfromtext: { Args: { "": string }; Returns: unknown }
      st_mpolyfromtext: { Args: { "": string }; Returns: unknown }
      st_multilinestringfromtext: { Args: { "": string }; Returns: unknown }
      st_multipointfromtext: { Args: { "": string }; Returns: unknown }
      st_multipolygonfromtext: { Args: { "": string }; Returns: unknown }
      st_node: { Args: { g: unknown }; Returns: unknown }
      st_normalize: { Args: { geom: unknown }; Returns: unknown }
      st_offsetcurve: {
        Args: { distance: number; line: unknown; params?: string }
        Returns: unknown
      }
      st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_perimeter: {
        Args: { geog: unknown; use_spheroid?: boolean }
        Returns: number
      }
      st_pointfromtext: { Args: { "": string }; Returns: unknown }
      st_pointm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
        }
        Returns: unknown
      }
      st_pointz: {
        Args: {
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_pointzm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_polyfromtext: { Args: { "": string }; Returns: unknown }
      st_polygonfromtext: { Args: { "": string }; Returns: unknown }
      st_project: {
        Args: { azimuth: number; distance: number; geog: unknown }
        Returns: unknown
      }
      st_quantizecoordinates: {
        Args: {
          g: unknown
          prec_m?: number
          prec_x: number
          prec_y?: number
          prec_z?: number
        }
        Returns: unknown
      }
      st_reduceprecision: {
        Args: { geom: unknown; gridsize: number }
        Returns: unknown
      }
      st_relate: { Args: { geom1: unknown; geom2: unknown }; Returns: string }
      st_removerepeatedpoints: {
        Args: { geom: unknown; tolerance?: number }
        Returns: unknown
      }
      st_segmentize: {
        Args: { geog: unknown; max_segment_length: number }
        Returns: unknown
      }
      st_setsrid:
      | { Args: { geog: unknown; srid: number }; Returns: unknown }
      | { Args: { geom: unknown; srid: number }; Returns: unknown }
      st_sharedpaths: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_shortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_simplifypolygonhull: {
        Args: { geom: unknown; is_outer?: boolean; vertex_fraction: number }
        Returns: unknown
      }
      st_split: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_square: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_squaregrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_srid:
      | { Args: { geog: unknown }; Returns: number }
      | { Args: { geom: unknown }; Returns: number }
      st_subdivide: {
        Args: { geom: unknown; gridsize?: number; maxvertices?: number }
        Returns: unknown[]
      }
      st_swapordinates: {
        Args: { geom: unknown; ords: unknown }
        Returns: unknown
      }
      st_symdifference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_symmetricdifference: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_tileenvelope: {
        Args: {
          bounds?: unknown
          margin?: number
          x: number
          y: number
          zoom: number
        }
        Returns: unknown
      }
      st_touches: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_transform:
      | {
        Args: { from_proj: string; geom: unknown; to_proj: string }
        Returns: unknown
      }
      | {
        Args: { from_proj: string; geom: unknown; to_srid: number }
        Returns: unknown
      }
      | { Args: { geom: unknown; to_proj: string }; Returns: unknown }
      st_triangulatepolygon: { Args: { g1: unknown }; Returns: unknown }
      st_union:
      | { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      | {
        Args: { geom1: unknown; geom2: unknown; gridsize: number }
        Returns: unknown
      }
      st_voronoilines: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_voronoipolygons: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_wkbtosql: { Args: { wkb: string }; Returns: unknown }
      st_wkttosql: { Args: { "": string }; Returns: unknown }
      st_wrapx: {
        Args: { geom: unknown; move: number; wrap: number }
        Returns: unknown
      }
      unlockrows: { Args: { "": string }; Returns: number }
      updategeometrysrid: {
        Args: {
          catalogn_name: string
          column_name: string
          new_srid_in: number
          schema_name: string
          table_name: string
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      geometry_dump: {
        path: number[] | null
        geom: unknown
      }
      valid_detail: {
        valid: boolean | null
        reason: string | null
        location: unknown
      }
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
  | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
  : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
  ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
  : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
