import punycode from "punycode/punycode.js";

// LinkGuard query keys. Match whole keys, apart from the utm_ family.
const trackers = new Set(
  (
    "fbclid gclid dclid gbraid wbraid msclkid twclid ttclid yclid igshid igsh mid mc_cid mc_eid si ref ref_src ref_url spm " +
    "srsltid gad_source gad_campaignid gclsrc _gl _ga _gac _gid _hsenc _hsmi __hstc __hssc __hsfp hsctatracking " +
    "mkt_tok vero_id vero_conv _branch_match_id _branch_referrer action_object_map action_type_map action_ref_map " +
    "cmpid campaign_id ad_id adgroupid adset_id adid clickid affiliate_id aff_id affiliateid partner_id " +
    "rb_clickid epik irclickid scid s_cid ncid mbid wickedid oly_anon_id oly_enc_id " +
    "trk trkinfo trkemail linkedin_fat_id li_fat_id share_id share_app_id share_link_id " +
    "pk_campaign pk_kwd pk_source pk_medium pk_content pk_cid pk_vid mtm_campaign mtm_keyword mtm_source mtm_medium mtm_content " +
    "matomo_campaign matomo_keyword hsa_acc hsa_cam hsa_grp hsa_ad hsa_src hsa_tgt hsa_mt hsa_net hsa_ver"
  ).split(" "),
);
export function inspectLink(input: string) {
  const raw = input.trim();
  if (!/^https?:\/\/[^/?#]/i.test(raw) || raw.length > 8192 || /[\x00-\x20\\]/.test(raw)) return null;
  try {
    const u = new URL(raw);
    const ascii = u.hostname,
      unicode = punycode.toUnicode(ascii);
    const labels = unicode.split(".");
    const lookalike = labels.some((l) => {
      const scripts = [/\p{Script=Latin}/u, /\p{Script=Cyrillic}/u, /\p{Script=Greek}/u].filter((re) =>
        re.test(l),
      );
      return (
        scripts.length > 1 ||
        (/[\p{Script=Cyrillic}\p{Script=Greek}]/u.test(l) && /^[аеорсхуіјѕкмтвнαεικορτυχ0-9-]+$/iu.test(l))
      );
    });
    const flags = {
      lookalike,
      idn: ascii !== unicode,
      user: !!(u.username || u.password),
      ip: /^\[|^\d+(\.\d+){3}$/.test(ascii),
      port: !!u.port,
      http: u.protocol === "http:",
      deep: labels.length >= 6,
    };
    // Preserve the byte spelling of retained values, duplicate keys, order and hash.
    const removed: string[] = [];
    const query = u.search
      .slice(1)
      .split("&")
      .filter((pair) => {
        const key = new URLSearchParams("x=" + pair.split("=")[0]).get("x")!.toLowerCase();
        if (key.startsWith("utm_") || trackers.has(key)) {
          removed.push(key);
          return false;
        }
        return true;
      })
      .join("&");
    u.search = query;
    // Never include embedded credentials in the shareable result.
    u.username = "";
    u.password = "";
    return { ascii, unicode, flags, removed, clean: u.href };
  } catch {
    return null;
  }
}
