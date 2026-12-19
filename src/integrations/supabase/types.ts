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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      experiences: {
        Row: {
          company: string
          created_at: string
          description: string
          end_date: string
          id: string
          position: string
          responsibilities: string[]
          sort_order: number
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company: string
          created_at?: string
          description?: string
          end_date?: string
          id?: string
          position: string
          responsibilities?: string[]
          sort_order?: number
          start_date?: string
          updated_at?: string
        }
        Update: {
          company?: string
          created_at?: string
          description?: string
          end_date?: string
          id?: string
          position?: string
          responsibilities?: string[]
          sort_order?: number
          start_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_photos: {
        Row: {
          category: string
          created_at: string
          id: string
          image_url: string
          sort_order: number
          storage_path: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          image_url: string
          sort_order?: number
          storage_path: string
          title?: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          image_url?: string
          sort_order?: number
          storage_path?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profile: {
        Row: {
          bio: string
          email: string
          headline: string
          id: string
          intro: string
          location: string
          name: string
          philosophy: string
          profile_image_url: string | null
          resume_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string
          email?: string
          headline?: string
          id?: string
          intro?: string
          location?: string
          name?: string
          philosophy?: string
          profile_image_url?: string | null
          resume_url?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string
          email?: string
          headline?: string
          id?: string
          intro?: string
          location?: string
          name?: string
          philosophy?: string
          profile_image_url?: string | null
          resume_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      project_sections: {
        Row: {
          body: string
          caption: string
          created_at: string
          heading: string
          id: string
          images: string[]
          items: string[]
          project_id: string
          section_type: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          caption?: string
          created_at?: string
          heading?: string
          id?: string
          images?: string[]
          items?: string[]
          project_id: string
          section_type?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          body?: string
          caption?: string
          created_at?: string
          heading?: string
          id?: string
          images?: string[]
          items?: string[]
          project_id?: string
          section_type?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_sections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          category: string
          client: string
          created_at: string
          description: string
          design_process: string
          featured: boolean
          final_design: string
          gallery: string[]
          goals: string
          hero_image_url: string | null
          id: string
          live_url: string | null
          notes: string
          outcome: string
          platform: string
          problem: string
          published: boolean
          research: string
          role: string
          slug: string
          sort_order: number
          summary: string
          tags: string[]
          thumbnail_url: string | null
          timeline: string
          title: string
          updated_at: string
          year: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          client?: string
          created_at?: string
          description?: string
          design_process?: string
          featured?: boolean
          final_design?: string
          gallery?: string[]
          goals?: string
          hero_image_url?: string | null
          id?: string
          live_url?: string | null
          notes?: string
          outcome?: string
          platform?: string
          problem?: string
          published?: boolean
          research?: string
          role?: string
          slug: string
          sort_order?: number
          summary?: string
          tags?: string[]
          thumbnail_url?: string | null
          timeline?: string
          title: string
          updated_at?: string
          year?: string
        }
        Update: {
          category?: string
          client?: string
          created_at?: string
          description?: string
          design_process?: string
          featured?: boolean
          final_design?: string
          gallery?: string[]
          goals?: string
          hero_image_url?: string | null
          id?: string
          live_url?: string | null
          notes?: string
          outcome?: string
          platform?: string
          problem?: string
          published?: boolean
          research?: string
          role?: string
          slug?: string
          sort_order?: number
          summary?: string
          tags?: string[]
          thumbnail_url?: string | null
          timeline?: string
          title?: string
          updated_at?: string
          year?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          contact_email: string
          id: string
          seo_description: string
          seo_title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string
          id?: string
          seo_description?: string
          seo_title?: string
          updated_at?: string
        }
        Update: {
          contact_email?: string
          id?: string
          seo_description?: string
          seo_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          category: string
          created_at: string
          id: string
          level: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          level?: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          level?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          id: string
          label: string
          sort_order: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          sort_order?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          sort_order?: number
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
      public_contact: {
        Row: {
          email: string | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
        }
        Update: {
          email?: string | null
        }
        Relationships: []
      }
      public_profile: {
        Row: {
          bio: string | null
          headline: string | null
          id: string | null
          intro: string | null
          location: string | null
          name: string | null
          philosophy: string | null
          profile_image_url: string | null
          resume_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          headline?: string | null
          id?: string | null
          intro?: string | null
          location?: string | null
          name?: string | null
          philosophy?: string | null
          profile_image_url?: string | null
          resume_url?: string | null
          updated_at?: string | null
        }
        Update: {
          bio?: string | null
          headline?: string | null
          id?: string | null
          intro?: string | null
          location?: string | null
          name?: string | null
          philosophy?: string | null
          profile_image_url?: string | null
          resume_url?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin"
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
      app_role: ["admin"],
    },
  },
} as const
