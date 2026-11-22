CREATE TABLE public.discount_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (code = lower(code) AND length(code) BETWEEN 2 AND 40),
  percent integer NOT NULL CHECK (percent BETWEEN 1 AND 90),
  applies_to text NOT NULL DEFAULT 'all' CHECK (applies_to IN ('all','moissanite')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.discount_codes TO authenticated;
GRANT ALL ON public.discount_codes TO service_role;
ALTER TABLE public.discount_codes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage discount codes" ON public.discount_codes FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.check_discount_code(p_code text)
RETURNS TABLE(code text, percent integer, applies_to text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT d.code, d.percent, d.applies_to FROM public.discount_codes d
  WHERE d.code = lower(regexp_replace(trim(p_code), '\s+', '', 'g')) AND d.is_active
$$;
GRANT EXECUTE ON FUNCTION public.check_discount_code(text) TO anon, authenticated;