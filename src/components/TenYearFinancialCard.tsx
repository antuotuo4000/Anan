import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { MonographCardMeta } from '../monographCardsData';
import { FONT_MONO } from '../theme';

interface TenYearFinancialCardProps {
  hub: MonographCardMeta;
  isEn: boolean;
}

export const TenYearFinancialCard: React.FC<TenYearFinancialCardProps> = ({ hub, isEn }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-3px)',
          boxShadow: '0 12px 28px rgba(0, 115, 230, 0.14)',
        },
      }}
    >
      <CardActionArea
        component="a"
        href={`./reports/${hub.file}`}
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', p: 0 }}
      >
        <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: 0 }}>
              <Box
                sx={{
                  px: 1,
                  py: 0.35,
                  borderRadius: '7px',
                  background: 'linear-gradient(135deg, #0073E6 0%, #0059B2 100%)',
                  color: '#fff',
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  flexShrink: 0,
                }}
              >
                {hub.ticker}
              </Box>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 800 }}>
                {isEn ? hub.enName : hub.zhName}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center', flexShrink: 0 }}>
              <Chip
                label={isEn ? '10Y Fin' : '十年财报'}
                size="small"
                color="primary"
                variant="outlined"
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: '0.67rem',
                  fontWeight: 700,
                  height: 22,
                  borderRadius: '6px',
                  bgcolor: 'rgba(0, 115, 230, 0.08)',
                }}
              />
              <Chip
                label={`${isEn ? 'Grade' : '评级'} ${hub.grade}`}
                size="small"
                color="secondary"
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: '0.7rem',
                  height: 22,
                  borderRadius: '6px',
                }}
              />
            </Stack>
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
            {hub.period} · {hub.quartersLabel}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              lineHeight: 1.62,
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

          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Chip
              label={hub.rev10Y}
              size="small"
              variant="outlined"
              sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
            />
            <Chip
              label={hub.marginLabel}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
            />
            <Chip
              label={hub.fcfLabel}
              size="small"
              color="secondary"
              variant="outlined"
              sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
            />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
