import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { MonographCardMeta } from '../monographCardsData';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

interface TenYearFinancialCardProps {
  hub: MonographCardMeta;
  isEn: boolean;
}

/**
 * Apple HIG Content-Layer Editorial Card:
 * - Opaque grouped cell (--bg-cell), never Liquid Glass
 * - Restrained color budget (color.md): monochrome typography + single semantic grade signal paired with text
 * - Tabular monospace financial ledger strip replacing competing colored chips
 */
export const TenYearFinancialCard: React.FC<TenYearFinancialCardProps> = ({ hub, isEn }) => {
  return (
    <Card
      sx={(theme) => ({
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px',
        '&:hover': {
          borderColor: APPLE_TOKENS.light.separator,
          transform: 'translateY(-1px)',
        },
        ...theme.applyStyles('dark', {
          '&:hover': {
            borderColor: APPLE_TOKENS.dark.separator,
          },
        }),
      })}
    >
      <CardActionArea
        component="a"
        href={`./reports/${hub.file}`}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          p: 0,
        }}
      >
        <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {/* Row 1: Ticker + Entity Title + Single Grade Badge */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.25 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: 0 }}>
              <Box
                component="span"
                sx={(theme) => ({
                  px: 1,
                  py: 0.35,
                  borderRadius: '7px',
                  backgroundColor: APPLE_TOKENS.light.fill2,
                  color: 'text.primary',
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.03em',
                  flexShrink: 0,
                  ...theme.applyStyles('dark', {
                    backgroundColor: APPLE_TOKENS.dark.fill2,
                  }),
                })}
              >
                {hub.ticker}
              </Box>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700, letterSpacing: '-0.015em' }}>
                {isEn ? hub.enName : hub.zhName}
              </Typography>
            </Stack>

            <Box
              component="span"
              sx={(theme) => ({
                px: 0.9,
                py: 0.25,
                borderRadius: '999px',
                backgroundColor: APPLE_TOKENS.light.posBg,
                color: APPLE_TOKENS.light.posText,
                fontFamily: FONT_MONO,
                fontSize: '0.72rem',
                fontWeight: 600,
                flexShrink: 0,
                ...theme.applyStyles('dark', {
                  backgroundColor: APPLE_TOKENS.dark.posBg,
                  color: APPLE_TOKENS.dark.posText,
                }),
              })}
            >
              {isEn ? `Grade ${hub.grade}` : `评级 ${hub.grade}`}
            </Box>
          </Box>

          {/* Row 2: Period & Audit Metadata */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontFamily: FONT_MONO, fontSize: '0.75rem', letterSpacing: '0.01em' }}
          >
            {hub.period} · {hub.quartersLabel}
          </Typography>

          {/* Row 3: Concise 2-Line Thesis */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: '0.9rem',
              lineHeight: 1.55,
              flex: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {isEn ? hub.thesisEn : hub.thesisZh}
          </Typography>

          <Divider />

          {/* Row 4: Clean Tabular Financial Ledger Strip */}
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Typography
              variant="caption"
              sx={{
                fontFamily: FONT_MONO,
                fontWeight: 600,
                fontSize: '0.75rem',
                color: 'text.primary',
              }}
            >
              {hub.rev10Y}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontFamily: FONT_MONO,
                fontWeight: 600,
                fontSize: '0.75rem',
                color: 'primary.main',
              }}
            >
              {hub.marginLabel}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontFamily: FONT_MONO,
                fontWeight: 600,
                fontSize: '0.75rem',
                color: 'secondary.main',
              }}
            >
              {hub.fcfLabel}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
