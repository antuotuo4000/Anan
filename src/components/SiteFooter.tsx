import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { useAppState } from '../context/AppStateContext';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

const FOOTER_COLUMNS = [
  {
    zh: '旗舰十年财报中枢',
    en: 'Flagship 10Y Hubs',
    links: [
      { zh: '苹果 AAPL · 40 季专论', en: 'Apple (AAPL) 40Q', href: './reports/drv_aapl_08.html' },
      { zh: '微软 MSFT · 40 季专论', en: 'Microsoft (MSFT) 40Q', href: './reports/drv_msft_12.html' },
      { zh: '英伟达 NVDA · 43 季专论', en: 'NVIDIA (NVDA) 43Q', href: './reports/drv_nvda_05.html' },
      { zh: '谷歌 GOOGL · 43 季专论', en: 'Alphabet (GOOGL) 43Q', href: './reports/drv_google_12.html' },
      { zh: 'Meta · 43 季专论', en: 'Meta (META) 43Q', href: './reports/drv_meta_13.html' },
      { zh: '台积电 TSMC · 43 季专论', en: 'TSMC (TSM) 43Q', href: './reports/drv_tsmc_03.html' },
    ],
  },
  {
    zh: '六大研究维度',
    en: 'Research Dimensions',
    links: [
      { zh: '财报分析（10年全景）', en: 'Financial Analysis', href: './blocks.html?cat=fin' },
      { zh: '商业模式拆解', en: 'Business Models', href: './blocks.html?cat=biz' },
      { zh: '产品与服务矩阵', en: 'Products & Services', href: './blocks.html?cat=prod' },
      { zh: '企业文化与组织', en: 'Corporate Culture', href: './blocks.html?cat=culture' },
      { zh: '高管与董事档案', en: 'Executives & Boards', href: './blocks.html?cat=exec' },
      { zh: '知名投资人思想', en: 'Famous Investors', href: './blocks.html?cat=investor' },
    ],
  },
  {
    zh: '价值投资大师馆',
    en: 'Value Masters',
    links: [
      { zh: '段永平 · 49 卷思想档案', en: 'Duan Yongping', href: './google-executives.html?company=duan' },
      { zh: '沃伦·巴菲特 · 26 卷', en: 'Warren Buffett', href: './google-executives.html?company=buffett' },
      { zh: '查理·芒格 · 22 卷', en: 'Charlie Munger', href: './google-executives.html?company=munger' },
      { zh: '彼得·林奇 · 27 卷', en: 'Peter Lynch', href: './google-executives.html?company=lynch' },
      { zh: '本杰明·格雷厄姆 · 22 卷', en: 'Benjamin Graham', href: './google-executives.html?company=graham' },
      { zh: '李录 · 16 卷', en: 'Li Lu', href: './google-executives.html?company=lilu' },
    ],
  },
  {
    zh: '核心科技与消费公司',
    en: 'Core Companies',
    links: [
      { zh: '亚马逊 Amazon', en: 'Amazon (AMZN)', href: './google-executives.html?company=amzn' },
      { zh: '特斯拉 Tesla', en: 'Tesla (TSLA)', href: './google-executives.html?company=tsla' },
      { zh: '奈飞 Netflix', en: 'Netflix (NFLX)', href: './google-executives.html?company=nflx' },
      { zh: '甲骨文 Oracle', en: 'Oracle (ORCL)', href: './google-executives.html?company=orcl' },
      { zh: '伯克希尔 BRK', en: 'Berkshire Hathaway', href: './google-executives.html?company=brk' },
      { zh: '贵州茅台 600519', en: 'Kweichow Moutai', href: './google-executives.html?company=moutai' },
    ],
  },
  {
    zh: '工具与核查框架',
    en: 'Tools & Frameworks',
    links: [
      { zh: '巴菲特 24 条买入检查清单', en: 'Buffett 24-Point Checklist', href: './reports/buffett_checklist.html' },
      { zh: '史蒂夫·乔布斯专论', en: 'Steve Jobs Monograph', href: './steve-jobs.html' },
      { zh: '全站 614 篇研报检索', en: 'All 614 Reports', href: './blocks.html' },
      { zh: '标普 500 成分股中枢', en: 'S&P 500 Hub (SPY)', href: './reports/drv_spy_03.html' },
      { zh: '纳斯达克 100 成分股中枢', en: 'Nasdaq 100 Hub (QQQ)', href: './reports/drv_qqq_01.html' },
    ],
  },
];

export const SiteFooter: React.FC = () => {
  const { lang } = useAppState();
  const isEn = lang === 'en';

  return (
    <Box
      component="footer"
      sx={(theme) => ({
        mt: 8,
        pt: 6,
        pb: 'calc(env(safe-area-inset-bottom, 0px) + 32px)',
        borderTop: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
        backgroundColor: APPLE_TOKENS.light.bgCell,
        ...theme.applyStyles('dark', {
          borderTopColor: APPLE_TOKENS.dark.separatorSubtle,
          backgroundColor: APPLE_TOKENS.dark.bgCell,
        }),
      })}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3.5}>
          {FOOTER_COLUMNS.map((col) => (
            <Grid key={col.zh} size={{ xs: 6, sm: 4, md: 2.4 }}>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  color: 'text.primary',
                  display: 'block',
                  mb: 1.5,
                }}
              >
                {isEn ? col.en : col.zh}
              </Typography>
              <Stack spacing={1}>
                {col.links.map((lk) => (
                  <Link
                    key={lk.href}
                    href={lk.href}
                    underline="hover"
                    color="text.secondary"
                    sx={{
                      fontSize: '0.84rem',
                      fontWeight: 400,
                      lineHeight: 1.4,
                      transition: 'color 150ms ease',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    {isEn ? lk.en : lk.zh}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Paper
          sx={(theme) => ({
            p: 2,
            borderRadius: '12px',
            backgroundColor: APPLE_TOKENS.light.bgGrouped,
            border: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
            ...theme.applyStyles('dark', {
              backgroundColor: APPLE_TOKENS.dark.bgGrouped,
              borderColor: APPLE_TOKENS.dark.separatorSubtle,
            }),
          })}
        >
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.65, display: 'block' }}>
            {isEn ? (
              <>
                <strong>Disclaimer:</strong> All company analyses, executive dossiers, corporate culture studies, and 10-year financial monographs on this site are independent personal research notes compiled from public SEC disclosures for educational reflection only, and do not constitute investment advice.
              </>
            ) : (
              <>
                <strong>研究免责声明：</strong>
                本站刊载的所有公司分析、十年财报全景专论、高管档案、企业文化研究及估值讨论均为作者基于公开 SEC 披露资料整理的独立研究与复盘笔记，仅用于学术交流与投资复盘，不构成任何形式的证券买卖建议。
              </>
            )}
          </Typography>
        </Paper>

        <Box
          sx={{
            mt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
            {isEn
              ? '© 2026 Anan Research · Independent Value Investing Archive & SEC EDGAR Monographs'
              : '© 2026 王安安数据中心 · Anan Research · 独立价值投资研究档案'}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
            LONG-TERM FUNDAMENTALS · MARGIN OF SAFETY
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
