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
      achievements: {
        Row: {
          created_at: string
          criteria: NonNullable<Json>
          description: string
          icon: string
          id: string
          key: string
          name: string
          sort_order: number
          tier: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criteria: NonNullable<Json>
          description: string
          icon: string
          id?: string
          key: string
          name: string
          sort_order?: number
          tier?: string
          xp_reward?: number
        }
        Update: {
          created_at?: string
          criteria?: NonNullable<Json>
          description?: string
          icon?: string
          id?: string
          key?: string
          name?: string
          sort_order?: number
          tier?: string
          xp_reward?: number
        }
        Relationships: []
      }
      challenge_definitions: {
        Row: {
          active: boolean
          created_at: string
          description: string
          icon: string
          id: string
          key: string
          name: string
          sort_order: number
          target: number
          type: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description: string
          icon: string
          id?: string
          key: string
          name: string
          sort_order?: number
          target: number
          type: string
          xp_reward?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string
          icon?: string
          id?: string
          key?: string
          name?: string
          sort_order?: number
          target?: number
          type?: string
          xp_reward?: number
        }
        Relationships: []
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
      friendships: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      household_members: {
        Row: {
          household_id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          household_id: string
          joined_at?: string
          user_id: string
        }
        Update: {
          household_id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "household_members_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      households: {
        Row: {
          created_at: string
          id: string
          invite_code: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invite_code?: string
          name?: string
          owner_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invite_code?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      meal_plans: {
        Row: {
          created_at: string
          household_id: string | null
          id: string
          meal: string
          plan_date: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          household_id?: string | null
          id?: string
          meal?: string
          plan_date: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          household_id?: string | null
          id?: string
          meal?: string
          plan_date?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meal_plans_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          days_before: number
          email_enabled: boolean
          in_app_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days_before?: number
          email_enabled?: boolean
          in_app_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          days_before?: number
          email_enabled?: boolean
          in_app_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          days_left: number | null
          id: string
          item_id: string | null
          notify_date: string
          read_at: string | null
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          days_left?: number | null
          id?: string
          item_id?: string | null
          notify_date?: string
          read_at?: string | null
          title: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          days_left?: number | null
          id?: string
          item_id?: string | null
          notify_date?: string
          read_at?: string | null
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "pantry_items"
            referencedColumns: ["id"]
          },
        ]
      }
      pantry_items: {
        Row: {
          added_at: string
          co2_impact: string
          created_at: string
          household_id: string | null
          id: string
          image_url: string | null
          location: string
          name: string
          shelf_life_days: number
          status: string
          status_changed_at: string | null
          user_id: string
          weight_kg: number
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          co2_impact?: string
          created_at?: string
          household_id?: string | null
          id?: string
          image_url?: string | null
          location?: string
          name: string
          shelf_life_days?: number
          status?: string
          status_changed_at?: string | null
          user_id: string
          weight_kg?: number
        }
        Update: {
          added_at?: string
          co2_impact?: string
          created_at?: string
          household_id?: string | null
          id?: string
          image_url?: string | null
          location?: string
          name?: string
          shelf_life_days?: number
          status?: string
          status_changed_at?: string | null
          user_id?: string
          weight_kg?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      shopping_list_items: {
        Row: {
          checked: boolean
          created_at: string
          household_id: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked?: boolean
          created_at?: string
          household_id?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          checked?: boolean
          created_at?: string
          household_id?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopping_list_items_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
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
      user_achievements: {
        Row: {
          achievement_id: string
          id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenge_bonuses: {
        Row: {
          bonus_xp: number
          claimed_at: string
          id: string
          user_id: string
          week_start: string
          week_streak: number
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          bonus_xp: number
          claimed_at?: string
          id?: string
          user_id: string
          week_start: string
          week_streak: number
          xp_awarded: number
        }
        Update: {
          bonus_xp?: number
          claimed_at?: string
          id?: string
          user_id?: string
          week_start?: string
          week_streak?: number
          xp_awarded?: number
        }
        Relationships: []
      }
      user_challenge_streaks: {
        Row: {
          last_completed_week: string | null
          updated_at: string
          user_id: string
          week_streak: number
        }
        ComputedFields: never
        Insert: {
          last_completed_week?: string | null
          updated_at?: string
          user_id: string
          week_streak?: number
        }
        Update: {
          last_completed_week?: string | null
          updated_at?: string
          user_id?: string
          week_streak?: number
        }
        Relationships: []
      }
      user_geo: {
        Row: {
          created_at: string
          last_city: string | null
          last_country: string | null
          last_country_code: string | null
          last_ip: string | null
          last_org: string | null
          last_region: string | null
          last_seen_at: string
          last_timezone: string | null
          signup_city: string | null
          signup_country: string | null
          signup_country_code: string | null
          signup_ip: string | null
          signup_org: string | null
          signup_region: string | null
          signup_timezone: string | null
          updated_at: string
          user_id: string
          vpn_reason: string | null
          vpn_suspected: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_city?: string | null
          last_country?: string | null
          last_country_code?: string | null
          last_ip?: string | null
          last_org?: string | null
          last_region?: string | null
          last_seen_at?: string
          last_timezone?: string | null
          signup_city?: string | null
          signup_country?: string | null
          signup_country_code?: string | null
          signup_ip?: string | null
          signup_org?: string | null
          signup_region?: string | null
          signup_timezone?: string | null
          updated_at?: string
          user_id: string
          vpn_reason?: string | null
          vpn_suspected?: boolean
        }
        Update: {
          created_at?: string
          last_city?: string | null
          last_country?: string | null
          last_country_code?: string | null
          last_ip?: string | null
          last_org?: string | null
          last_region?: string | null
          last_seen_at?: string
          last_timezone?: string | null
          signup_city?: string | null
          signup_country?: string | null
          signup_country_code?: string | null
          signup_ip?: string | null
          signup_org?: string | null
          signup_region?: string | null
          signup_timezone?: string | null
          updated_at?: string
          user_id?: string
          vpn_reason?: string | null
          vpn_suspected?: boolean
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
      user_stats: {
        Row: {
          current_streak: number
          items_consumed: number
          items_tossed: number
          kg_saved: number
          kg_wasted: number
          last_activity_date: string | null
          level: number
          longest_streak: number
          updated_at: string
          user_id: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          current_streak?: number
          items_consumed?: number
          items_tossed?: number
          kg_saved?: number
          kg_wasted?: number
          last_activity_date?: string | null
          level?: number
          longest_streak?: number
          updated_at?: string
          user_id: string
          xp?: number
        }
        Update: {
          current_streak?: number
          items_consumed?: number
          items_tossed?: number
          kg_saved?: number
          kg_wasted?: number
          last_activity_date?: string | null
          level?: number
          longest_streak?: number
          updated_at?: string
          user_id?: string
          xp?: number
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          environment: string | null
          expires_at: string | null
          is_lifetime: boolean
          paddle_customer_id: string | null
          paddle_subscription_id: string | null
          paddle_transaction_id: string | null
          plan: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          environment?: string | null
          expires_at?: string | null
          is_lifetime?: boolean
          paddle_customer_id?: string | null
          paddle_subscription_id?: string | null
          paddle_transaction_id?: string | null
          plan?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          environment?: string | null
          expires_at?: string | null
          is_lifetime?: boolean
          paddle_customer_id?: string | null
          paddle_subscription_id?: string | null
          paddle_transaction_id?: string | null
          plan?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_tags: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          tag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          tag: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          tag?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_add_user_tag: {
        Args: { _tag: string; _user_id: string }
        Returns: undefined
      }
      admin_remove_user_tag: {
        Args: { _tag: string; _user_id: string }
        Returns: undefined
      }
      admin_set_user_plan: {
        Args: { _billing?: string; _plan: string; _user_id: string }
        Returns: {
          environment: string | null
          expires_at: string | null
          is_lifetime: boolean
          paddle_customer_id: string | null
          paddle_subscription_id: string | null
          paddle_transaction_id: string | null
          plan: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      apply_paid_plan: {
        Args: {
          _environment: string
          _expires: string
          _paddle_customer_id: string
          _paddle_subscription_id: string
          _paddle_transaction_id: string
          _plan: string
          _status: string
          _user_id: string
        }
        Returns: undefined
      }
      check_and_unlock_achievements: {
        Args: { _user_id: string }
        Returns: {
          icon: string
          key: string
          name: string
          tier: string
          xp_reward: number
        }[]
      }
      claim_weekly_bonus: {
        Args: { _user_id: string }
        Returns: {
          awarded: boolean
          bonus_xp: number
          message: string
          week_streak: number
        }[]
      }
      create_household: { Args: { _name: string }; Returns: string }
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
      get_admin_users_overview: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_items: number
          avatar_url: string
          consumed_items: number
          display_name: string
          email: string
          is_lifetime: boolean
          joined_at: string
          last_activity: string
          last_city: string
          last_country: string
          last_country_code: string
          last_ip: string
          last_org: string
          last_sign_in_at: string
          plan: string
          plan_expires_at: string
          plan_started_at: string
          plan_status: string
          signup_city: string
          signup_country: string
          signup_country_code: string
          signup_ip: string
          signup_region: string
          tags: string[]
          tossed_items: number
          total_items: number
          total_saved_kg: number
          total_wasted_kg: number
          user_id: string
          vpn_reason: string
          vpn_suspected: boolean
        }[]
      }
      get_community_common_items: {
        Args: Record<PropertyKey, never>
        Returns: {
          count: number
          name: string
          total_kg: number
        }[]
      }
      get_community_impact: {
        Args: Record<PropertyKey, never>
        Returns: {
          total_co2_saved_kg: number
          total_co2_wasted_kg: number
          total_items: number
          total_saved_kg: number
          total_users: number
          total_wasted_kg: number
        }[]
      }
      get_community_top_contributors: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          display_name: string
          items_consumed: number
          kg_saved: number
          rank: number
          user_id: string
        }[]
      }
      get_community_weekly_trend: {
        Args: Record<PropertyKey, never>
        Returns: {
          saved_kg: number
          wasted_kg: number
          week_start: string
        }[]
      }
      get_friends: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          created_at: string
          direction: string
          display_name: string
          friendship_id: string
          status: string
          user_id: string
        }[]
      }
      get_leaderboard: {
        Args: { _friends_only?: boolean; _period: string }
        Returns: {
          avatar_url: string
          display_name: string
          items_consumed: number
          kg_saved: number
          rank: number
          user_id: string
        }[]
      }
      get_weekly_challenges: {
        Args: { _user_id: string }
        Returns: {
          all_completed: boolean
          bonus_claimed: boolean
          bonus_xp: number
          completed: boolean
          description: string
          icon: string
          key: string
          name: string
          progress: number
          sort_order: number
          target: number
          type: string
          week_end: string
          week_start: string
          week_streak: number
          xp_reward: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_household_member: {
        Args: { _hid: string; _uid: string }
        Returns: boolean
      }
      join_household: { Args: { _code: string }; Returns: string }
      leave_household: { Args: Record<PropertyKey, never>; Returns: undefined }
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
      recompute_user_stats: { Args: { _user_id: string }; Returns: undefined }
      search_members: {
        Args: { _q: string }
        Returns: {
          avatar_url: string
          display_name: string
          relation: string
          user_id: string
        }[]
      }
      set_my_plan: {
        Args: { _billing?: string; _plan: string }
        Returns: {
          environment: string | null
          expires_at: string | null
          is_lifetime: boolean
          paddle_customer_id: string | null
          paddle_subscription_id: string | null
          paddle_transaction_id: string | null
          plan: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      sync_expiry_notifications: { Args: { _user_id: string }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
