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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ab_events: {
        Row: {
          created_at: string
          event_type: string
          experiment: string
          id: string
          language: string | null
          path: string | null
          session_id: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          experiment: string
          id?: string
          language?: string | null
          path?: string | null
          session_id: string
          variant: string
        }
        Update: {
          created_at?: string
          event_type?: string
          experiment?: string
          id?: string
          language?: string | null
          path?: string | null
          session_id?: string
          variant?: string
        }
        Relationships: []
      }
      change_requests: {
        Row: {
          cost_delta: number
          created_at: string
          days_delta: number
          decided_at: string | null
          decided_by: string | null
          detail: string | null
          id: string
          project_id: string
          raised_on: string
          ref: string | null
          source: string | null
          status: Database["public"]["Enums"]["cr_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cost_delta?: number
          created_at?: string
          days_delta?: number
          decided_at?: string | null
          decided_by?: string | null
          detail?: string | null
          id?: string
          project_id: string
          raised_on?: string
          ref?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["cr_status"]
          title: string
          updated_at?: string
        }
        Update: {
          cost_delta?: number
          created_at?: string
          days_delta?: number
          decided_at?: string | null
          decided_by?: string | null
          detail?: string | null
          id?: string
          project_id?: string
          raised_on?: string
          ref?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["cr_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "change_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "change_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      client_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          phone: string
          purpose: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          phone: string
          purpose: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
          purpose?: string
          user_id?: string | null
        }
        Relationships: []
      }
      comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          edited_at: string | null
          id: string
          lead_id: string | null
          mentions: string[]
          project_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          edited_at?: string | null
          id?: string
          lead_id?: string | null
          mentions?: string[]
          project_id?: string | null
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          edited_at?: string | null
          id?: string
          lead_id?: string | null
          mentions?: string[]
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "comments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          converted_lead_id: string | null
          created_at: string
          dismissed_at: string | null
          email: string
          handled_by: string | null
          id: string
          message: string
          name: string
          phone: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          converted_lead_id?: string | null
          created_at?: string
          dismissed_at?: string | null
          email: string
          handled_by?: string | null
          id?: string
          message: string
          name: string
          phone?: string | null
          user_id?: string | null
        }
        Update: {
          converted_lead_id?: string | null
          created_at?: string
          dismissed_at?: string | null
          email?: string
          handled_by?: string | null
          id?: string
          message?: string
          name?: string
          phone?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_messages_converted_lead_id_fkey"
            columns: ["converted_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          created_at: string
          created_by: string | null
          doc: NonNullable<Json>
          id: string
          lead_id: string
          proposal_id: string | null
          source: string
          status: Database["public"]["Enums"]["contract_status"]
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          doc?: NonNullable<Json>
          id?: string
          lead_id: string
          proposal_id?: string | null
          source?: string
          status?: Database["public"]["Enums"]["contract_status"]
          updated_at?: string
          version?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          doc?: NonNullable<Json>
          id?: string
          lead_id?: string
          proposal_id?: string | null
          source?: string
          status?: Database["public"]["Enums"]["contract_status"]
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "contracts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      design_images: {
        Row: {
          caption: string | null
          created_at: string
          design_id: string
          file_name: string | null
          height: number | null
          id: string
          kind: string
          room: string | null
          sort_order: number
          storage_path: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          design_id: string
          file_name?: string | null
          height?: number | null
          id?: string
          kind?: string
          room?: string | null
          sort_order?: number
          storage_path: string
          width?: number | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          design_id?: string
          file_name?: string | null
          height?: number | null
          id?: string
          kind?: string
          room?: string | null
          sort_order?: number
          storage_path?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "design_images_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      designs: {
        Row: {
          accept_note: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          designer_id: string | null
          feedback: string | null
          id: string
          lead_id: string
          notes: string | null
          reject_reason: string | null
          revision_proposal_id: string | null
          revision_request: string | null
          revision_requested_at: string | null
          revision_requested_by: string | null
          status: Database["public"]["Enums"]["design_status"]
          submitted_at: string | null
          summary: string | null
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          accept_note?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          designer_id?: string | null
          feedback?: string | null
          id?: string
          lead_id: string
          notes?: string | null
          reject_reason?: string | null
          revision_proposal_id?: string | null
          revision_request?: string | null
          revision_requested_at?: string | null
          revision_requested_by?: string | null
          status?: Database["public"]["Enums"]["design_status"]
          submitted_at?: string | null
          summary?: string | null
          updated_at?: string
          version?: number
        }
        Update: {
          accept_note?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          designer_id?: string | null
          feedback?: string | null
          id?: string
          lead_id?: string
          notes?: string | null
          reject_reason?: string | null
          revision_proposal_id?: string | null
          revision_request?: string | null
          revision_requested_at?: string | null
          revision_requested_by?: string | null
          status?: Database["public"]["Enums"]["design_status"]
          submitted_at?: string | null
          summary?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "designs_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "designs_designer_id_fkey"
            columns: ["designer_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "designs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_requests: {
        Row: {
          approved_discount: number | null
          client_note: string | null
          decided_at: string | null
          decided_by: string | null
          gm_note: string | null
          id: string
          lead_id: string
          option_label: string
          proposal_id: string | null
          quoted_amount: number
          requested_at: string
          requested_by: string | null
          requested_discount: number
          status: string
        }
        ComputedFields: never
        Insert: {
          approved_discount?: number | null
          client_note?: string | null
          decided_at?: string | null
          decided_by?: string | null
          gm_note?: string | null
          id?: string
          lead_id: string
          option_label: string
          proposal_id?: string | null
          quoted_amount: number
          requested_at?: string
          requested_by?: string | null
          requested_discount: number
          status?: string
        }
        Update: {
          approved_discount?: number | null
          client_note?: string | null
          decided_at?: string | null
          decided_by?: string | null
          gm_note?: string | null
          id?: string
          lead_id?: string
          option_label?: string
          proposal_id?: string | null
          quoted_amount?: number
          requested_at?: string
          requested_by?: string | null
          requested_discount?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "discount_requests_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_requests_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      ffe_costing_private: {
        Row: {
          costing_id: string
          gm_notes: string | null
          markup_pct: number
          return_note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          costing_id: string
          gm_notes?: string | null
          markup_pct?: number
          return_note?: string | null
          updated_at?: string
        }
        Update: {
          costing_id?: string
          gm_notes?: string | null
          markup_pct?: number
          return_note?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ffe_costing_private_costing_id_fkey"
            columns: ["costing_id"]
            isOneToOne: true
            referencedRelation: "ffe_costings"
            referencedColumns: ["id"]
          },
        ]
      }
      ffe_costings: {
        Row: {
          created_at: string
          id: string
          lead_id: string | null
          options: NonNullable<Json>
          project_id: string | null
          purpose: string
          quoted_at: string | null
          quoted_by: string | null
          quoted_fingerprint: string | null
          status: Database["public"]["Enums"]["costing_status"]
          submitted_at: string | null
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lead_id?: string | null
          options?: NonNullable<Json>
          project_id?: string | null
          purpose?: string
          quoted_at?: string | null
          quoted_by?: string | null
          quoted_fingerprint?: string | null
          status?: Database["public"]["Enums"]["costing_status"]
          submitted_at?: string | null
          updated_at?: string
          version?: number
        }
        Update: {
          created_at?: string
          id?: string
          lead_id?: string | null
          options?: NonNullable<Json>
          project_id?: string | null
          purpose?: string
          quoted_at?: string | null
          quoted_by?: string | null
          quoted_fingerprint?: string | null
          status?: Database["public"]["Enums"]["costing_status"]
          submitted_at?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "ffe_costings_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ffe_costings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ffe_costings_quoted_by_fkey"
            columns: ["quoted_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ffe_item_costs: {
        Row: {
          from_price_book: boolean
          item_id: string
          unit_cost: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          from_price_book?: boolean
          item_id: string
          unit_cost?: number | null
          updated_at?: string
        }
        Update: {
          from_price_book?: boolean
          item_id?: string
          unit_cost?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ffe_item_costs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "ffe_items"
            referencedColumns: ["id"]
          },
        ]
      }
      ffe_items: {
        Row: {
          category: string | null
          created_at: string
          delivered_on: string | null
          dims: string | null
          eta: string | null
          finish: string | null
          from_sales_at: string | null
          id: string
          installed_on: string | null
          internal: boolean
          item: string
          lead_id: string | null
          notes: string | null
          ordered_on: string | null
          po_ref: string | null
          priority_band: number | null
          priority_band_manual: boolean
          product_url: string | null
          project_id: string | null
          qty: number
          ref: string | null
          review: Database["public"]["Enums"]["ffe_review"] | null
          review_at: string | null
          review_by: string | null
          review_note: string | null
          review_prev: Json | null
          room: string
          sku: string | null
          sort_order: number
          spec: string | null
          stage: Database["public"]["Enums"]["proc_stage"]
          supplier_contact: string | null
          supplier_id: string | null
          supplier_name: string | null
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          delivered_on?: string | null
          dims?: string | null
          eta?: string | null
          finish?: string | null
          from_sales_at?: string | null
          id?: string
          installed_on?: string | null
          internal?: boolean
          item: string
          lead_id?: string | null
          notes?: string | null
          ordered_on?: string | null
          po_ref?: string | null
          priority_band?: number | null
          priority_band_manual?: boolean
          product_url?: string | null
          project_id?: string | null
          qty?: number
          ref?: string | null
          review?: Database["public"]["Enums"]["ffe_review"] | null
          review_at?: string | null
          review_by?: string | null
          review_note?: string | null
          review_prev?: Json | null
          room: string
          sku?: string | null
          sort_order?: number
          spec?: string | null
          stage?: Database["public"]["Enums"]["proc_stage"]
          supplier_contact?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          unit?: string | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          delivered_on?: string | null
          dims?: string | null
          eta?: string | null
          finish?: string | null
          from_sales_at?: string | null
          id?: string
          installed_on?: string | null
          internal?: boolean
          item?: string
          lead_id?: string | null
          notes?: string | null
          ordered_on?: string | null
          po_ref?: string | null
          priority_band?: number | null
          priority_band_manual?: boolean
          product_url?: string | null
          project_id?: string | null
          qty?: number
          ref?: string | null
          review?: Database["public"]["Enums"]["ffe_review"] | null
          review_at?: string | null
          review_by?: string | null
          review_note?: string | null
          review_prev?: Json | null
          room?: string
          sku?: string | null
          sort_order?: number
          spec?: string | null
          stage?: Database["public"]["Enums"]["proc_stage"]
          supplier_contact?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ffe_items_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ffe_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ffe_items_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      ffe_online_retailers: {
        Row: {
          added_at: string
          added_by: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          name: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          name?: string
        }
        Relationships: []
      }
      ffe_pickup_suppliers: {
        Row: {
          added_at: string
          added_by: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          name: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          name?: string
        }
        Relationships: []
      }
      ffe_price_book: {
        Row: {
          item: string
          product_url: string | null
          room_class: string
          source_lead: string | null
          unit_cost: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          item: string
          product_url?: string | null
          room_class: string
          source_lead?: string | null
          unit_cost: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          item?: string
          product_url?: string | null
          room_class?: string
          source_lead?: string | null
          unit_cost?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      form_email_log: {
        Row: {
          email: string
          form: string
          id: number
          kind: string
          request_id: number | null
          row_id: string
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          form: string
          id?: never
          kind: string
          request_id?: number | null
          row_id: string
          sent_at?: string
        }
        Update: {
          email?: string
          form?: string
          id?: never
          kind?: string
          request_id?: number | null
          row_id?: string
          sent_at?: string
        }
        Relationships: []
      }
      handover_checks: {
        Row: {
          checked_at: string | null
          checked_by: string | null
          id: string
          item_id: string | null
          line_key: string
          note: string | null
          present: boolean
          project_id: string
          snag_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string | null
          checked_by?: string | null
          id?: string
          item_id?: string | null
          line_key: string
          note?: string | null
          present?: boolean
          project_id: string
          snag_id?: string | null
          updated_at?: string
        }
        Update: {
          checked_at?: string | null
          checked_by?: string | null
          id?: string
          item_id?: string | null
          line_key?: string
          note?: string | null
          present?: boolean
          project_id?: string
          snag_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "handover_checks_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "ffe_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "handover_checks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "handover_checks_snag_id_fkey"
            columns: ["snag_id"]
            isOneToOne: false
            referencedRelation: "snags"
            referencedColumns: ["id"]
          },
        ]
      }
      handover_items: {
        Row: {
          done: boolean
          done_at: string | null
          done_by: string | null
          id: string
          label: string
          project_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          done?: boolean
          done_at?: string | null
          done_by?: string | null
          id?: string
          label: string
          project_id: string
          sort_order: number
        }
        Update: {
          done?: boolean
          done_at?: string | null
          done_by?: string | null
          id?: string
          label?: string
          project_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "handover_items_done_by_fkey"
            columns: ["done_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "handover_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      intake_forms: {
        Row: {
          budget_range: string
          client_type: string
          color_palette: string[] | null
          created_at: string
          design_style: string[] | null
          email: string
          id: string
          inspiration_links: string | null
          name: string
          phone: string | null
          property_size: string | null
          property_type: string | null
          spaces_to_design: string[] | null
          special_requirements: string | null
          status: string | null
          timeline: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          budget_range: string
          client_type: string
          color_palette?: string[] | null
          created_at?: string
          design_style?: string[] | null
          email: string
          id?: string
          inspiration_links?: string | null
          name: string
          phone?: string | null
          property_size?: string | null
          property_type?: string | null
          spaces_to_design?: string[] | null
          special_requirements?: string | null
          status?: string | null
          timeline: string
          user_id?: string | null
        }
        Update: {
          budget_range?: string
          client_type?: string
          color_palette?: string[] | null
          created_at?: string
          design_style?: string[] | null
          email?: string
          id?: string
          inspiration_links?: string | null
          name?: string
          phone?: string | null
          property_size?: string | null
          property_type?: string | null
          spaces_to_design?: string[] | null
          special_requirements?: string | null
          status?: string | null
          timeline?: string
          user_id?: string | null
        }
        Relationships: []
      }
      issues: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          owner_id: string | null
          project_id: string
          raised_on: string
          ref: string | null
          resolved_at: string | null
          severity: Database["public"]["Enums"]["issue_severity"]
          status: Database["public"]["Enums"]["issue_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          owner_id?: string | null
          project_id: string
          raised_on?: string
          ref?: string | null
          resolved_at?: string | null
          severity?: Database["public"]["Enums"]["issue_severity"]
          status?: Database["public"]["Enums"]["issue_status"]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          owner_id?: string | null
          project_id?: string
          raised_on?: string
          ref?: string | null
          resolved_at?: string | null
          severity?: Database["public"]["Enums"]["issue_severity"]
          status?: Database["public"]["Enums"]["issue_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "issues_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "issues_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_contacts: {
        Row: {
          channel: string
          created_at: string
          happened_at: string
          id: string
          lead_id: string
          logged_by: string
          next_follow: string | null
          next_step: string | null
          note: string | null
          outcome: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          happened_at?: string
          id?: string
          lead_id: string
          logged_by: string
          next_follow?: string | null
          next_step?: string | null
          note?: string | null
          outcome: string
        }
        Update: {
          channel?: string
          created_at?: string
          happened_at?: string
          id?: string
          lead_id?: string
          logged_by?: string
          next_follow?: string | null
          next_step?: string | null
          note?: string | null
          outcome?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_contacts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_digest_runs: {
        Row: {
          day: string
          detail: string | null
          emails: number
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          day: string
          detail?: string | null
          emails?: number
          sent_at?: string
        }
        Update: {
          day?: string
          detail?: string | null
          emails?: number
          sent_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          budget: number | null
          building: string | null
          closed_at: string | null
          converted_project_id: string | null
          created_at: string
          created_by: string | null
          designer_id: string | null
          drive_url: string | null
          email: string | null
          exp_handover: string | null
          floor_plan: string | null
          handover_status: string | null
          id: string
          is_demo: boolean
          last_contact: string | null
          location: string | null
          lost_reason: string | null
          name: string
          next_follow: string | null
          notes: string | null
          phone: string | null
          property: string | null
          ref: string
          refs: string | null
          sales_id: string | null
          scope: string | null
          size: string | null
          source: string | null
          status: Database["public"]["Enums"]["lead_status"]
          style: string | null
          target_date: string | null
          unit_type: string | null
          updated_at: string
          use_type: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: number | null
          building?: string | null
          closed_at?: string | null
          converted_project_id?: string | null
          created_at?: string
          created_by?: string | null
          designer_id?: string | null
          drive_url?: string | null
          email?: string | null
          exp_handover?: string | null
          floor_plan?: string | null
          handover_status?: string | null
          id?: string
          is_demo?: boolean
          last_contact?: string | null
          location?: string | null
          lost_reason?: string | null
          name: string
          next_follow?: string | null
          notes?: string | null
          phone?: string | null
          property?: string | null
          ref?: string
          refs?: string | null
          sales_id?: string | null
          scope?: string | null
          size?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          style?: string | null
          target_date?: string | null
          unit_type?: string | null
          updated_at?: string
          use_type?: string | null
        }
        Update: {
          budget?: number | null
          building?: string | null
          closed_at?: string | null
          converted_project_id?: string | null
          created_at?: string
          created_by?: string | null
          designer_id?: string | null
          drive_url?: string | null
          email?: string | null
          exp_handover?: string | null
          floor_plan?: string | null
          handover_status?: string | null
          id?: string
          is_demo?: boolean
          last_contact?: string | null
          location?: string | null
          lost_reason?: string | null
          name?: string
          next_follow?: string | null
          notes?: string | null
          phone?: string | null
          property?: string | null
          ref?: string
          refs?: string | null
          sales_id?: string | null
          scope?: string | null
          size?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          style?: string | null
          target_date?: string | null
          unit_type?: string | null
          updated_at?: string
          use_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_designer_id_fkey"
            columns: ["designer_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "leads_sales_id_fkey"
            columns: ["sales_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          emailed_at: string | null
          id: string
          kind: string
          lead_id: string | null
          project_id: string | null
          read: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          emailed_at?: string | null
          id?: string
          kind: string
          lead_id?: string | null
          project_id?: string | null
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          emailed_at?: string | null
          id?: string
          kind?: string
          lead_id?: string | null
          project_id?: string | null
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
        ]
      }
      package_costings: {
        Row: {
          items: NonNullable<Json>
          lead_id: string
          prices: NonNullable<Json>
          proposal_id: string
          request_id: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          items?: NonNullable<Json>
          lead_id: string
          prices?: NonNullable<Json>
          proposal_id: string
          request_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          items?: NonNullable<Json>
          lead_id?: string
          prices?: NonNullable<Json>
          proposal_id?: string
          request_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_costings_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_costings_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_costings_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "discount_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      package_prices: {
        Row: {
          amount: number
          layout: string
          tier: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          layout: string
          tier: string
        }
        Update: {
          amount?: number
          layout?: string
          tier?: string
        }
        Relationships: []
      }
      project_costs_private: {
        Row: {
          act_ops: number | null
          act_proc: number | null
          est_ops: number | null
          est_proc: number | null
          project_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          act_ops?: number | null
          act_proc?: number | null
          est_ops?: number | null
          est_proc?: number | null
          project_id: string
          updated_at?: string
        }
        Update: {
          act_ops?: number | null
          act_proc?: number | null
          est_ops?: number | null
          est_proc?: number | null
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_costs_private_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_files: {
        Row: {
          category: string | null
          created_at: string
          file_name: string
          id: string
          in_drive: boolean
          lead_id: string | null
          project_id: string | null
          size_bytes: number | null
          storage_path: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          file_name: string
          id?: string
          in_drive?: boolean
          lead_id?: string | null
          project_id?: string | null
          size_bytes?: number | null
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          file_name?: string
          id?: string
          in_drive?: boolean
          lead_id?: string | null
          project_id?: string | null
          size_bytes?: number | null
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_files_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
        ]
      }
      project_value_private: {
        Row: {
          project_id: string
          updated_at: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          project_id: string
          updated_at?: string
          value?: number | null
        }
        Update: {
          project_id?: string
          updated_at?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_value_private_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          act_ops: number | null
          act_proc: number | null
          actual_handover: string | null
          client: string | null
          code: string
          confirmed_at: string | null
          confirmed_by: string | null
          co_coordinator_id: string | null
          contractor_in: string | null
          coordinator_id: string | null
          created_at: string
          created_by: string | null
          delivery_address: string | null
          designer_id: string | null
          drive_url: string | null
          est_ops: number | null
          est_proc: number | null
          handover_date: string | null
          id: string
          is_demo: boolean
          lead_id: string | null
          location: string | null
          name: string
          next_due: string | null
          next_due_date: string | null
          notes: string | null
          on_site_by: string | null
          overall_pct: number
          pay_status: Database["public"]["Enums"]["pay_status"]
          proc_pct: number
          property: string | null
          received: number | null
          risk: Database["public"]["Enums"]["risk_level"]
          sales_id: string | null
          stage: Database["public"]["Enums"]["project_stage"]
          start_date: string | null
          unit: string | null
          unit_type: string | null
          updated_at: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          act_ops?: number | null
          act_proc?: number | null
          actual_handover?: string | null
          client?: string | null
          code?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          co_coordinator_id?: string | null
          contractor_in?: string | null
          coordinator_id?: string | null
          created_at?: string
          created_by?: string | null
          delivery_address?: string | null
          designer_id?: string | null
          drive_url?: string | null
          est_ops?: number | null
          est_proc?: number | null
          handover_date?: string | null
          id?: string
          is_demo?: boolean
          lead_id?: string | null
          location?: string | null
          name: string
          next_due?: string | null
          next_due_date?: string | null
          notes?: string | null
          on_site_by?: string | null
          overall_pct?: number
          pay_status?: Database["public"]["Enums"]["pay_status"]
          proc_pct?: number
          property?: string | null
          received?: number | null
          risk?: Database["public"]["Enums"]["risk_level"]
          sales_id?: string | null
          stage?: Database["public"]["Enums"]["project_stage"]
          start_date?: string | null
          unit?: string | null
          unit_type?: string | null
          updated_at?: string
          value?: number | null
        }
        Update: {
          act_ops?: number | null
          act_proc?: number | null
          actual_handover?: string | null
          client?: string | null
          code?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          co_coordinator_id?: string | null
          contractor_in?: string | null
          coordinator_id?: string | null
          created_at?: string
          created_by?: string | null
          delivery_address?: string | null
          designer_id?: string | null
          drive_url?: string | null
          est_ops?: number | null
          est_proc?: number | null
          handover_date?: string | null
          id?: string
          is_demo?: boolean
          lead_id?: string | null
          location?: string | null
          name?: string
          next_due?: string | null
          next_due_date?: string | null
          notes?: string | null
          on_site_by?: string | null
          overall_pct?: number
          pay_status?: Database["public"]["Enums"]["pay_status"]
          proc_pct?: number
          property?: string | null
          received?: number | null
          risk?: Database["public"]["Enums"]["risk_level"]
          sales_id?: string | null
          stage?: Database["public"]["Enums"]["project_stage"]
          start_date?: string | null
          unit?: string | null
          unit_type?: string | null
          updated_at?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_confirmed_by_fkey"
            columns: ["confirmed_by"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_co_coordinator_id_fkey"
            columns: ["co_coordinator_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_coordinator_id_fkey"
            columns: ["coordinator_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_designer_id_fkey"
            columns: ["designer_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_sales_id_fkey"
            columns: ["sales_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
        ]
      }
      proposals: {
        Row: {
          accepted_option: Json | null
          created_at: string
          created_by: string | null
          currency: string
          decided_at: string | null
          design_id: string | null
          discount: number | null
          id: string
          lead_id: string
          line_items: NonNullable<Json>
          sent_at: string | null
          status: Database["public"]["Enums"]["proposal_status"]
          subtotal: number | null
          terms: string | null
          total: number | null
          updated_at: string
          valid_until: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          accepted_option?: Json | null
          created_at?: string
          created_by?: string | null
          currency?: string
          decided_at?: string | null
          design_id?: string | null
          discount?: number | null
          id?: string
          lead_id: string
          line_items?: NonNullable<Json>
          sent_at?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          subtotal?: number | null
          terms?: string | null
          total?: number | null
          updated_at?: string
          valid_until?: string | null
          version?: number
        }
        Update: {
          accepted_option?: Json | null
          created_at?: string
          created_by?: string | null
          currency?: string
          decided_at?: string | null
          design_id?: string | null
          discount?: number | null
          id?: string
          lead_id?: string
          line_items?: NonNullable<Json>
          sent_at?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          subtotal?: number | null
          terms?: string | null
          total?: number | null
          updated_at?: string
          valid_until?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposals_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      requirement_briefs: {
        Row: {
          access_notes: string | null
          approved_at: string | null
          assigned_at: string | null
          attachments: NonNullable<Json>
          avoid: string | null
          bedrooms: NonNullable<Json>
          budget_notes: string | null
          colour_notes: string | null
          colours: NonNullable<Json>
          created_at: string
          created_by: string | null
          designer_id: string | null
          extra: NonNullable<Json>
          ffe: NonNullable<Json>
          header: NonNullable<Json>
          id: string
          lead_id: string
          lists: NonNullable<Json>
          must_haves: string | null
          ready_at: string | null
          resubmitted_at: string | null
          revision_note: string | null
          rooms: NonNullable<Json>
          status: Database["public"]["Enums"]["brief_status"]
          style: NonNullable<Json>
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_notes?: string | null
          approved_at?: string | null
          assigned_at?: string | null
          attachments?: NonNullable<Json>
          avoid?: string | null
          bedrooms?: NonNullable<Json>
          budget_notes?: string | null
          colour_notes?: string | null
          colours?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          designer_id?: string | null
          extra?: NonNullable<Json>
          ffe?: NonNullable<Json>
          header?: NonNullable<Json>
          id?: string
          lead_id: string
          lists?: NonNullable<Json>
          must_haves?: string | null
          ready_at?: string | null
          resubmitted_at?: string | null
          revision_note?: string | null
          rooms?: NonNullable<Json>
          status?: Database["public"]["Enums"]["brief_status"]
          style?: NonNullable<Json>
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          access_notes?: string | null
          approved_at?: string | null
          assigned_at?: string | null
          attachments?: NonNullable<Json>
          avoid?: string | null
          bedrooms?: NonNullable<Json>
          budget_notes?: string | null
          colour_notes?: string | null
          colours?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          designer_id?: string | null
          extra?: NonNullable<Json>
          ffe?: NonNullable<Json>
          header?: NonNullable<Json>
          id?: string
          lead_id?: string
          lists?: NonNullable<Json>
          must_haves?: string | null
          ready_at?: string | null
          resubmitted_at?: string | null
          revision_note?: string | null
          rooms?: NonNullable<Json>
          status?: Database["public"]["Enums"]["brief_status"]
          style?: NonNullable<Json>
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "requirement_briefs_designer_id_fkey"
            columns: ["designer_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "requirement_briefs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      simplify_requests: {
        Row: {
          client_budget: number
          closed_at: string | null
          cost_at_request: number
          id: string
          lead_id: string
          new_amount: number | null
          note: string | null
          option_label: string
          proposal_id: string | null
          quoted_amount: number
          requested_at: string
          requested_by: string | null
          status: string
          target_cost: number
        }
        ComputedFields: never
        Insert: {
          client_budget: number
          closed_at?: string | null
          cost_at_request: number
          id?: string
          lead_id: string
          new_amount?: number | null
          note?: string | null
          option_label: string
          proposal_id?: string | null
          quoted_amount: number
          requested_at?: string
          requested_by?: string | null
          status?: string
          target_cost: number
        }
        Update: {
          client_budget?: number
          closed_at?: string | null
          cost_at_request?: number
          id?: string
          lead_id?: string
          new_amount?: number | null
          note?: string | null
          option_label?: string
          proposal_id?: string | null
          quoted_amount?: number
          requested_at?: string
          requested_by?: string | null
          status?: string
          target_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "simplify_requests_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simplify_requests_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      snags: {
        Row: {
          area: string
          created_at: string
          description: string
          fixed_on: string | null
          id: string
          owner_id: string | null
          photo_path: string | null
          project_id: string
          ref: string | null
          ref_seq: number | null
          status: Database["public"]["Enums"]["snag_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          created_at?: string
          description: string
          fixed_on?: string | null
          id?: string
          owner_id?: string | null
          photo_path?: string | null
          project_id: string
          ref?: string | null
          ref_seq?: number | null
          status?: Database["public"]["Enums"]["snag_status"]
          updated_at?: string
        }
        Update: {
          area?: string
          created_at?: string
          description?: string
          fixed_on?: string | null
          id?: string
          owner_id?: string | null
          photo_path?: string | null
          project_id?: string
          ref?: string | null
          ref_seq?: number | null
          status?: Database["public"]["Enums"]["snag_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "snags_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "snags_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          category: string | null
          contact: string | null
          created_at: string
          email: string | null
          id: string
          lead_time: string | null
          name: string
          notes: string | null
          payment_terms: string | null
          phone: string | null
          rating: number | null
          status: Database["public"]["Enums"]["supplier_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lead_time?: string | null
          name: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          rating?: number | null
          status?: Database["public"]["Enums"]["supplier_status"]
          updated_at?: string
        }
        Update: {
          category?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lead_time?: string | null
          name?: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          rating?: number | null
          status?: Database["public"]["Enums"]["supplier_status"]
          updated_at?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          assignee_id: string | null
          auto_kind: string | null
          created_at: string
          created_by: string | null
          detail: string | null
          done: boolean
          done_at: string | null
          drawing_kind: string | null
          due_at: string | null
          due_date: string | null
          id: string
          lead_id: string | null
          priority: Database["public"]["Enums"]["task_priority"]
          project_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          auto_kind?: string | null
          created_at?: string
          created_by?: string | null
          detail?: string | null
          done?: boolean
          done_at?: string | null
          drawing_kind?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          assignee_id?: string | null
          auto_kind?: string | null
          created_at?: string
          created_by?: string | null
          detail?: string | null
          done?: boolean
          done_at?: string | null
          drawing_kind?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "tasks_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      workspace_invites: {
        Row: {
          created_at: string
          email: string
          full_name: string
          invited_by: string | null
          role: Database["public"]["Enums"]["workspace_role"]
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          invited_by?: string | null
          role: Database["public"]["Enums"]["workspace_role"]
          title?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["workspace_role"]
          title?: string | null
        }
        Relationships: []
      }
      workspace_members: {
        Row: {
          active: boolean
          created_at: string
          email: string
          full_name: string
          is_demo: boolean
          role: Database["public"]["Enums"]["workspace_role"]
          second_role: Database["public"]["Enums"]["workspace_role"] | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          email: string
          full_name: string
          is_demo?: boolean
          role: Database["public"]["Enums"]["workspace_role"]
          second_role?: Database["public"]["Enums"]["workspace_role"] | null
          title?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string
          full_name?: string
          is_demo?: boolean
          role?: Database["public"]["Enums"]["workspace_role"]
          second_role?: Database["public"]["Enums"]["workspace_role"] | null
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_see_costing_private: {
        Args: { _costing: string; _uid: string }
        Returns: boolean
      }
      can_see_costs: {
        Args: { _project: string; _uid: string }
        Returns: boolean
      }
      can_see_costs_item: {
        Args: { _item: string; _uid: string }
        Returns: boolean
      }
      can_see_ffe: {
        Args: { _lead: string; _project: string; _uid: string }
        Returns: boolean
      }
      can_see_lead: { Args: { _lead: string; _uid: string }; Returns: boolean }
      can_see_project: {
        Args: { _project: string; _uid: string }
        Returns: boolean
      }
      can_see_project_costs: {
        Args: { _project: string; _uid: string }
        Returns: boolean
      }
      can_see_project_value: {
        Args: { _project: string; _uid: string }
        Returns: boolean
      }
      can_touch_workspace_object: {
        Args: { _name: string; _uid: string }
        Returns: boolean
      }
      is_gm: { Args: { _uid: string }; Returns: boolean }
      is_ws_member: { Args: { _uid: string }; Returns: boolean }
      ws_assign_brief: {
        Args: { _brief: string; _designer: string }
        Returns: undefined
      }
      ws_assign_lead_designer: {
        Args: { _designer: string; _lead: string }
        Returns: undefined
      }
      ws_assign_project_coordinator: {
        Args: { _coordinator: string; _project: string }
        Returns: undefined
      }
      ws_assign_project_designer: {
        Args: { _designer: string; _project: string }
        Returns: undefined
      }
      ws_brief_queue: {
        Args: Record<PropertyKey, never>
        Returns: {
          brief_id: string
          budget: number
          lead_id: string
          name: string
          property: string
          status: Database["public"]["Enums"]["brief_status"]
          submitted_at: string
          target_date: string
          unit_type: string
        }[]
      }
      ws_buy_task: {
        Args: {
          _detail: string
          _drawing?: string
          _due: string
          _kind: string
          _project: string
          _title: string
        }
        Returns: undefined
      }
      ws_can_cost_package: { Args: { _lead: string }; Returns: boolean }
      ws_can_log_lead: { Args: { l: string; u: string }; Returns: boolean }
      ws_confirm_ffe_list: { Args: { _project: string }; Returns: undefined }
      ws_contract_delivery_address: {
        Args: { _doc: Json; _location: string }
        Returns: string
      }
      ws_contract_sections: { Args: { _lead: string }; Returns: Json }
      ws_convert_lead: {
        Args: { _handover: string; _lead: string }
        Returns: Json
      }
      ws_coordinator_on_lead: {
        Args: { _lead: string; _uid: string }
        Returns: boolean
      }
      ws_cost_overview: {
        Args: Record<PropertyKey, never>
        Returns: {
          cost: number
          costing_status: string
          items: number
          lead_id: string
          name: string
          options: Json
          project_code: string
          ref: string
          stage: string
          uncosted: number
        }[]
      }
      ws_costing_notes: { Args: { _costing: string }; Returns: Json }
      ws_costing_options: { Args: { _costing: string }; Returns: Json }
      ws_cr_costs: {
        Args: { _project?: string }
        Returns: {
          cost_delta: number
          id: string
        }[]
      }
      ws_create_drawing_tasks: {
        Args: {
          _designer: string
          _lead: string
          _project: string
          _title: string
        }
        Returns: undefined
      }
      ws_decide_budget: {
        Args: { _approve: boolean; _note: string; _project: string }
        Returns: undefined
      }
      ws_decide_discount: {
        Args: {
          _amount: number
          _approve: boolean
          _gm_note: string
          _request: string
        }
        Returns: undefined
      }
      ws_drawing_hours: { Args: { _kind: string }; Returns: number }
      ws_drawing_kinds: { Args: Record<PropertyKey, never>; Returns: string[] }
      ws_ffe_back_in_stock: {
        Args: { _items: string[]; _note?: string }
        Returns: number
      }
      ws_ffe_band: {
        Args: {
          _category: string
          _item: string
          _room: string
          _supplier?: string
        }
        Returns: number
      }
      ws_ffe_change_to_gm: {
        Args: { _item: string; _newt: number; _oldt: number; _what: string }
        Returns: undefined
      }
      ws_ffe_confirmed_edit: { Args: { _project: string }; Returns: undefined }
      ws_ffe_cost_total: { Args: { _lead: string }; Returns: number }
      ws_ffe_decide_change: {
        Args: { _approve: boolean; _item: string; _note: string }
        Returns: undefined
      }
      ws_ffe_edit_notify_lead: { Args: { _lead: string }; Returns: undefined }
      ws_ffe_fingerprint: { Args: { _lead: string }; Returns: string }
      ws_ffe_gaps: {
        Args: { _project: string }
        Returns: Record<string, unknown>
      }
      ws_ffe_internal_section: { Args: { _room: string }; Returns: boolean }
      ws_ffe_kind: {
        Args: { _category: string; _item: string; _room: string }
        Returns: string
      }
      ws_ffe_line_total: { Args: { _item: string }; Returns: number }
      ws_ffe_link: { Args: { _item: string; _room: string }; Returns: string }
      ws_ffe_online_supplier: { Args: { _supplier: string }; Returns: boolean }
      ws_ffe_out_of_stock: {
        Args: { _items: string[]; _note: string }
        Returns: number
      }
      ws_ffe_pickup_supplier: { Args: { _supplier: string }; Returns: boolean }
      ws_ffe_price: { Args: { _item: string; _room: string }; Returns: number }
      ws_ffe_price_suggest: {
        Args: { _item: string; _room: string }
        Returns: {
          closeness: number
          item: string
          room_class: string
          unit_cost: number
        }[]
      }
      ws_ffe_price_suggestions: {
        Args: { _lead?: string; _project?: string }
        Returns: {
          closeness: number
          item_id: string
          room_class: string
          suggestion: string
          unit_cost: number
        }[]
      }
      ws_ffe_reselected: { Args: { _item: string }; Returns: string }
      ws_ffe_split_parts: {
        Args: { _category: string; _item: string; _room: string }
        Returns: string[]
      }
      ws_ffe_tell_coordinators: {
        Args: { _body: string; _lead: string; _project: string; _title: string }
        Returns: undefined
      }
      ws_ffe_tell_gm: {
        Args: {
          _body: string
          _lead: string
          _once: boolean
          _project: string
          _title: string
        }
        Returns: undefined
      }
      ws_handover_due: {
        Args: { _days_before: number; _handover: string }
        Returns: string
      }
      ws_handover_tasks: { Args: { _project: string }; Returns: undefined }
      ws_has_role: {
        Args: {
          _role: Database["public"]["Enums"]["workspace_role"]
          _uid: string
        }
        Returns: boolean
      }
      ws_html_text: { Args: { _v: string }; Returns: string }
      ws_lead_attention: {
        Args: Record<PropertyKey, never>
        Returns: {
          days: number
          detail: string
          due: string
          lead_id: string
          lead_name: string
          owner: string
          reason: string
          ref: string
        }[]
      }
      ws_lead_budgets: {
        Args: Record<PropertyKey, never>
        Returns: {
          budget: number
          lead_id: string
        }[]
      }
      ws_lead_delete_block: {
        Args: { _lead: string; _uid: string }
        Returns: string
      }
      ws_lead_delete_preview: { Args: { _lead: string }; Returns: Json }
      ws_lead_digest_rows: { Args: { _owner: string }; Returns: string }
      ws_lead_storage_paths: { Args: { _lead: string }; Returns: string[] }
      ws_lead_timeline: {
        Args: { _lead: string }
        Returns: {
          at: string
          kind: string
          title: string
        }[]
      }
      ws_needs_budget: { Args: { _project: string }; Returns: boolean }
      ws_notify_ffe_completion: {
        Args: { _project: string }
        Returns: undefined
      }
      ws_notify_lead_followups: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      ws_notify_once: {
        Args: { _kind: string; _lead: string; _title: string; _user: string }
        Returns: undefined
      }
      ws_notify_overdue_drawings: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      ws_order_tasks: { Args: { _project: string }; Returns: undefined }
      ws_package_cost_refresh: {
        Args: { _proposal: string }
        Returns: undefined
      }
      ws_package_floor:
        | { Args: { _label: string; _lead: string }; Returns: number }
        | {
            Args: { _label: string; _lead: string; _units: number }
            Returns: number
          }
      ws_package_layout: { Args: { _unit: string }; Returns: string }
      ws_package_lead_setup: { Args: { _lead: string }; Returns: undefined }
      ws_package_save_costs: {
        Args: { _items: Json; _proposal: string }
        Returns: undefined
      }
      ws_package_snapshot: {
        Args: { _proposal: string; _request: string }
        Returns: undefined
      }
      ws_package_units: { Args: { _line_items: Json }; Returns: number }
      ws_price_book_apply: {
        Args: { _lead: string; _project?: string }
        Returns: number
      }
      ws_price_book_fill_from_lead: { Args: { _lead: string }; Returns: number }
      ws_price_floor: {
        Args: { _label: string; _lead: string }
        Returns: number
      }
      ws_project_coordinators: { Args: { _project: string }; Returns: string[] }
      ws_quote_still_covers: { Args: { _lead: string }; Returns: boolean }
      ws_recompute_proc_pct: { Args: { _project: string }; Returns: undefined }
      ws_release_procurement: {
        Args: { _project: string; _title: string }
        Returns: boolean
      }
      ws_request_design_for_package: { Args: { _lead: string }; Returns: Json }
      ws_request_discount: {
        Args: {
          _client_note: string
          _discount: number
          _label: string
          _proposal: string
        }
        Returns: string
      }
      ws_request_ffe_confirm: { Args: { _project: string }; Returns: undefined }
      ws_request_redesign: {
        Args: { _feedback: string; _lead: string; _proposal?: string }
        Returns: string
      }
      ws_request_simplify: {
        Args: {
          _budget: number
          _label: string
          _note: string
          _proposal: string
        }
        Returns: string
      }
      ws_resubmit_design_package: {
        Args: { _design: string; _note?: string }
        Returns: string
      }
      ws_return_ffe_list: {
        Args: { _note: string; _project: string }
        Returns: undefined
      }
      ws_role: {
        Args: { _uid: string }
        Returns: Database["public"]["Enums"]["workspace_role"]
      }
      ws_room_class: { Args: { _room: string }; Returns: string }
      ws_room_prefix: { Args: { _room: string }; Returns: string }
      ws_seed_ffe: {
        Args: { _lead: string; _project?: string }
        Returns: number
      }
      ws_seed_ffe_from_brief: {
        Args: { _lead: string; _project?: string }
        Returns: number
      }
      ws_seed_ffe_from_package: {
        Args: { _lead: string; _project?: string }
        Returns: number
      }
      ws_send_lead_digest: { Args: { _force?: boolean }; Returns: Json }
      ws_set_lead_budget: {
        Args: { _amount: number; _lead: string }
        Returns: undefined
      }
      ws_sign_contract: {
        Args: { _contract: string; _handover: string }
        Returns: string
      }
      ws_simplify_brief: {
        Args: { _lead: string }
        Returns: {
          cost_at_request: number
          id: string
          note: string
          requested_at: string
          status: string
          target_cost: number
        }[]
      }
      ws_submit_budget: { Args: { _project: string }; Returns: undefined }
      ws_submit_design_package: {
        Args: { _design: string }
        Returns: undefined
      }
      ws_submit_package_ffe: { Args: { _lead: string }; Returns: undefined }
      ws_sync_contract_items: { Args: { _contract: string }; Returns: number }
      ws_sync_drawing_task: {
        Args: { _kind: string; _project: string }
        Returns: undefined
      }
      ws_sync_ffe_from_contract: {
        Args: { _contract: string; _dry?: boolean }
        Returns: Json
      }
      ws_sync_ffe_from_proposal: {
        Args: { _dry?: boolean; _proposal: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
      brief_status:
        | "Draft"
        | "Submitted"
        | "Assigned"
        | "In Design"
        | "Design Ready"
        | "Design Approved"
        | "Revision Requested"
      contract_status: "Draft" | "Issued" | "Signed"
      costing_status: "Draft" | "Submitted" | "Returned" | "Quoted"
      cr_status: "Pending Approval" | "Approved" | "Rejected"
      design_status: "Draft" | "Submitted" | "Accepted" | "Rejected"
      ffe_review: "Out of stock" | "Awaiting GM approval"
      issue_severity: "Low" | "Medium" | "High"
      issue_status: "Open" | "Escalated" | "Resolved"
      lead_status:
        | "New Lead"
        | "Contacted"
        | "Qualified"
        | "Proposal Sent"
        | "Won"
        | "Lost"
      pay_status: "Not Due" | "Pending" | "Partially Paid" | "Paid" | "Overdue"
      proc_stage:
        | "Awaiting Quote"
        | "Quote Received"
        | "Negotiation"
        | "Awaiting Approval"
        | "Payment Required"
        | "Ordered"
        | "Supplier Confirmed"
        | "In Production"
        | "Ready for Delivery"
        | "Delivery Scheduled"
        | "Delivered"
        | "Installation Pending"
        | "Installed"
        | "Issue / Replacement"
        | "Closed"
      project_stage:
        | "Contract / Deposit"
        | "Site Survey"
        | "Design"
        | "Client Approval"
        | "Procurement"
        | "Production"
        | "Installation"
        | "Snagging"
        | "Handover"
        | "Closed"
      proposal_status: "Draft" | "Sent" | "Accepted" | "Rejected"
      risk_level: "Green" | "Yellow" | "Red"
      snag_status: "Open" | "Fixed" | "Verified"
      supplier_status: "Preferred" | "Approved" | "On Watch" | "Blocked"
      task_priority: "Low" | "Medium" | "High"
      workspace_role: "gm" | "sales" | "designer" | "coordinator"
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
      app_role: ["admin", "user"],
      brief_status: [
        "Draft",
        "Submitted",
        "Assigned",
        "In Design",
        "Design Ready",
        "Design Approved",
        "Revision Requested",
      ],
      contract_status: ["Draft", "Issued", "Signed"],
      costing_status: ["Draft", "Submitted", "Returned", "Quoted"],
      cr_status: ["Pending Approval", "Approved", "Rejected"],
      design_status: ["Draft", "Submitted", "Accepted", "Rejected"],
      ffe_review: ["Out of stock", "Awaiting GM approval"],
      issue_severity: ["Low", "Medium", "High"],
      issue_status: ["Open", "Escalated", "Resolved"],
      lead_status: [
        "New Lead",
        "Contacted",
        "Qualified",
        "Proposal Sent",
        "Won",
        "Lost",
      ],
      pay_status: ["Not Due", "Pending", "Partially Paid", "Paid", "Overdue"],
      proc_stage: [
        "Awaiting Quote",
        "Quote Received",
        "Negotiation",
        "Awaiting Approval",
        "Payment Required",
        "Ordered",
        "Supplier Confirmed",
        "In Production",
        "Ready for Delivery",
        "Delivery Scheduled",
        "Delivered",
        "Installation Pending",
        "Installed",
        "Issue / Replacement",
        "Closed",
      ],
      project_stage: [
        "Contract / Deposit",
        "Site Survey",
        "Design",
        "Client Approval",
        "Procurement",
        "Production",
        "Installation",
        "Snagging",
        "Handover",
        "Closed",
      ],
      proposal_status: ["Draft", "Sent", "Accepted", "Rejected"],
      risk_level: ["Green", "Yellow", "Red"],
      snag_status: ["Open", "Fixed", "Verified"],
      supplier_status: ["Preferred", "Approved", "On Watch", "Blocked"],
      task_priority: ["Low", "Medium", "High"],
      workspace_role: ["gm", "sales", "designer", "coordinator"],
    },
  },
} as const
