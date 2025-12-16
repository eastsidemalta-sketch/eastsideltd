-- Drop existing policies on user_roles
DROP POLICY IF EXISTS "Super admin can manage user roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can view user roles" ON public.user_roles;

-- Create new policies: both super_admin and admin can manage roles
CREATE POLICY "Admins can manage user roles" 
ON public.user_roles 
FOR ALL 
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));