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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      contact_settings: {
        Row: {
          contact_email: string
          created_at: string
          display_address_line1: string | null
          display_address_line2: string | null
          display_city: string | null
          display_country: string | null
          display_email: string | null
          display_phone: string | null
          display_postal_code: string | null
          enable_captcha: boolean | null
          id: string
          show_lastname_field: boolean | null
          show_message_field: boolean | null
          show_name_field: boolean | null
          show_phone_field: boolean | null
          show_subject_field: boolean | null
          success_message_en: string | null
          success_message_es: string | null
          success_message_fr: string | null
          success_message_it: string | null
          updated_at: string
        }
        Insert: {
          contact_email: string
          created_at?: string
          display_address_line1?: string | null
          display_address_line2?: string | null
          display_city?: string | null
          display_country?: string | null
          display_email?: string | null
          display_phone?: string | null
          display_postal_code?: string | null
          enable_captcha?: boolean | null
          id?: string
          show_lastname_field?: boolean | null
          show_message_field?: boolean | null
          show_name_field?: boolean | null
          show_phone_field?: boolean | null
          show_subject_field?: boolean | null
          success_message_en?: string | null
          success_message_es?: string | null
          success_message_fr?: string | null
          success_message_it?: string | null
          updated_at?: string
        }
        Update: {
          contact_email?: string
          created_at?: string
          display_address_line1?: string | null
          display_address_line2?: string | null
          display_city?: string | null
          display_country?: string | null
          display_email?: string | null
          display_phone?: string | null
          display_postal_code?: string | null
          enable_captcha?: boolean | null
          id?: string
          show_lastname_field?: boolean | null
          show_message_field?: boolean | null
          show_name_field?: boolean | null
          show_phone_field?: boolean | null
          show_subject_field?: boolean | null
          success_message_en?: string | null
          success_message_es?: string | null
          success_message_fr?: string | null
          success_message_it?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          is_read: boolean | null
          last_name: string | null
          message: string | null
          name: string | null
          phone: string | null
          subject: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_read?: boolean | null
          last_name?: string | null
          message?: string | null
          name?: string | null
          phone?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean | null
          last_name?: string | null
          message?: string | null
          name?: string | null
          phone?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      cookie_settings: {
        Row: {
          banner_text_en: string | null
          banner_text_es: string | null
          banner_text_fr: string | null
          banner_text_it: string | null
          cookie_policy_url: string | null
          created_at: string
          id: string
          privacy_policy_url: string | null
          updated_at: string
        }
        Insert: {
          banner_text_en?: string | null
          banner_text_es?: string | null
          banner_text_fr?: string | null
          banner_text_it?: string | null
          cookie_policy_url?: string | null
          created_at?: string
          id?: string
          privacy_policy_url?: string | null
          updated_at?: string
        }
        Update: {
          banner_text_en?: string | null
          banner_text_es?: string | null
          banner_text_fr?: string | null
          banner_text_it?: string | null
          cookie_policy_url?: string | null
          created_at?: string
          id?: string
          privacy_policy_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      footer_columns: {
        Row: {
          column_number: number
          content_type: string
          created_at: string
          id: string
          title_en: string | null
          title_es: string | null
          title_fr: string | null
          title_it: string | null
          updated_at: string
        }
        Insert: {
          column_number: number
          content_type?: string
          created_at?: string
          id?: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          updated_at?: string
        }
        Update: {
          column_number?: number
          content_type?: string
          created_at?: string
          id?: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      footer_links: {
        Row: {
          column_id: string | null
          created_at: string
          display_order: number | null
          id: string
          is_visible: boolean | null
          label_en: string | null
          label_es: string | null
          label_fr: string | null
          label_it: string
          updated_at: string
          url: string
        }
        Insert: {
          column_id?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          label_en?: string | null
          label_es?: string | null
          label_fr?: string | null
          label_it: string
          updated_at?: string
          url: string
        }
        Update: {
          column_id?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          label_en?: string | null
          label_es?: string | null
          label_fr?: string | null
          label_it?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "footer_links_column_id_fkey"
            columns: ["column_id"]
            isOneToOne: false
            referencedRelation: "footer_columns"
            referencedColumns: ["id"]
          },
        ]
      }
      footer_settings: {
        Row: {
          columns_count: number | null
          copyright_text_en: string | null
          copyright_text_es: string | null
          copyright_text_fr: string | null
          copyright_text_it: string | null
          created_at: string
          id: string
          show_social_links: boolean | null
          updated_at: string
        }
        Insert: {
          columns_count?: number | null
          copyright_text_en?: string | null
          copyright_text_es?: string | null
          copyright_text_fr?: string | null
          copyright_text_it?: string | null
          created_at?: string
          id?: string
          show_social_links?: boolean | null
          updated_at?: string
        }
        Update: {
          columns_count?: number | null
          copyright_text_en?: string | null
          copyright_text_es?: string | null
          copyright_text_fr?: string | null
          copyright_text_it?: string | null
          created_at?: string
          id?: string
          show_social_links?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      header_menu_items: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_visible: boolean | null
          label_en: string | null
          label_es: string | null
          label_fr: string | null
          label_it: string
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          label_en?: string | null
          label_es?: string | null
          label_fr?: string | null
          label_it: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          label_en?: string | null
          label_es?: string | null
          label_fr?: string | null
          label_it?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      header_settings: {
        Row: {
          created_at: string
          id: string
          logo_url: string | null
          show_language_selector: boolean | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          logo_url?: string | null
          show_language_selector?: boolean | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          logo_url?: string | null
          show_language_selector?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      page_versions: {
        Row: {
          content_en: string | null
          content_es: string | null
          content_fr: string | null
          content_it: string | null
          created_at: string
          created_by: string | null
          featured_image_url: string | null
          id: string
          is_published: boolean | null
          meta_description_en: string | null
          meta_description_es: string | null
          meta_description_fr: string | null
          meta_description_it: string | null
          page_id: string
          slug: string
          title_en: string | null
          title_es: string | null
          title_fr: string | null
          title_it: string | null
          version_number: number
        }
        Insert: {
          content_en?: string | null
          content_es?: string | null
          content_fr?: string | null
          content_it?: string | null
          created_at?: string
          created_by?: string | null
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          page_id: string
          slug: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          version_number?: number
        }
        Update: {
          content_en?: string | null
          content_es?: string | null
          content_fr?: string | null
          content_it?: string | null
          created_at?: string
          created_by?: string | null
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          page_id?: string
          slug?: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "page_versions_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page_path: string
          page_title: string | null
          referrer: string | null
          user_agent: string | null
          visitor_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          page_path: string
          page_title?: string | null
          referrer?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          page_path?: string
          page_title?: string | null
          referrer?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      pages: {
        Row: {
          author_id: string | null
          content_en: string | null
          content_es: string | null
          content_fr: string | null
          content_it: string | null
          created_at: string
          featured_image_url: string | null
          id: string
          is_published: boolean | null
          meta_description_en: string | null
          meta_description_es: string | null
          meta_description_fr: string | null
          meta_description_it: string | null
          slug: string
          title_en: string | null
          title_es: string | null
          title_fr: string | null
          title_it: string | null
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fr?: string | null
          content_it?: string | null
          created_at?: string
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          slug: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fr?: string | null
          content_it?: string | null
          created_at?: string
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          slug?: string
          title_en?: string | null
          title_es?: string | null
          title_fr?: string | null
          title_it?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          first_name: string | null
          full_name: string | null
          id: string
          last_name: string | null
          preferred_language:
            | Database["public"]["Enums"]["site_language"]
            | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          full_name?: string | null
          id: string
          last_name?: string | null
          preferred_language?:
            | Database["public"]["Enums"]["site_language"]
            | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          last_name?: string | null
          preferred_language?:
            | Database["public"]["Enums"]["site_language"]
            | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          active_languages: Database["public"]["Enums"]["site_language"][]
          admin_email: string
          admin_url_slug: string
          created_at: string
          default_language: Database["public"]["Enums"]["site_language"]
          id: string
          maintenance_message_en: string | null
          maintenance_message_es: string | null
          maintenance_message_fr: string | null
          maintenance_message_it: string | null
          maintenance_mode: boolean | null
          site_logo_url: string | null
          site_name: string
          timezone: string
          updated_at: string
        }
        Insert: {
          active_languages?: Database["public"]["Enums"]["site_language"][]
          admin_email: string
          admin_url_slug?: string
          created_at?: string
          default_language?: Database["public"]["Enums"]["site_language"]
          id?: string
          maintenance_message_en?: string | null
          maintenance_message_es?: string | null
          maintenance_message_fr?: string | null
          maintenance_message_it?: string | null
          maintenance_mode?: boolean | null
          site_logo_url?: string | null
          site_name?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          active_languages?: Database["public"]["Enums"]["site_language"][]
          admin_email?: string
          admin_url_slug?: string
          created_at?: string
          default_language?: Database["public"]["Enums"]["site_language"]
          id?: string
          maintenance_message_en?: string | null
          maintenance_message_es?: string | null
          maintenance_message_fr?: string | null
          maintenance_message_it?: string | null
          maintenance_mode?: boolean | null
          site_logo_url?: string | null
          site_name?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_visible: boolean | null
          platform: string
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          platform: string
          updated_at?: string
          url?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_visible?: boolean | null
          platform?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "editor" | "viewer"
      site_language: "it" | "en" | "fr" | "es"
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
    Enums: {
      app_role: ["super_admin", "admin", "editor", "viewer"],
      site_language: ["it", "en", "fr", "es"],
    },
  },
} as const
