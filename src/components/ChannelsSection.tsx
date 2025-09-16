import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { useLanguage } from "./LanguageContext";
import { Users, Trophy, Film, Music, Globe, Gamepad2, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const channelCategories = [
  {
    title: "Sports",
    description: "Live sports, matches, and tournaments",
    channels: "500+",
    icon: Trophy,
    color: "bg-orange-500",
    image: "https://i.imgur.com/2V2YDUb.jpeg"
  },
  {
    title: "Movies & Series",
    description: "Latest blockbusters and classic films",
    channels: "2000+",
    icon: Film,
    color: "bg-purple-500",
    image: "https://i.imgur.com/N0WsJ0W.jpeg"
  },
  {
    title: "Entertainment",
    description: "Talk shows, reality TV, and variety",
    channels: "800+",
    icon: Users,
    color: "bg-pink-500",
    image: "https://i.imgur.com/N0WsJ0W.jpeg"
  },
  {
    title: "Music",
    description: "Music videos, concerts, and festivals",
    channels: "300+",
    icon: Music,
    color: "bg-green-500",
    image: "https://i.imgur.com/WZ6VNax.png"
  },
  {
    title: "International",
    description: "Global channels in multiple languages",
    channels: "1500+",
    icon: Globe,
    color: "bg-blue-500",
    image: "https://i.imgur.com/HxAyTjL.png"
  },
  {
    title: "Gaming",
    description: "Gaming tournaments and esports",
    channels: "200+",
    icon: Gamepad2,
    color: "bg-cyan-500",
    image: "https://i.imgur.com/oqO9dky.png"
  }
];

export function ChannelsSection() {
  const { t } = useLanguage();
  return (
    <section id="channels" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            {t('channels.title1')} <span className="text-red-500">{t('channels.title2')}</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('channels.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {channelCategories.map((category, index) => {
            const IconComponent = category.icon;
            const keyMap = (title: string) => {
              switch (title) {
                case 'Sports':
                  return { titleKey: 'channels.sports', descKey: 'channels.sportsDesc' };
                case 'Movies & Series':
                  return { titleKey: 'channels.movies', descKey: 'channels.moviesDesc' };
                case 'Entertainment':
                  return { titleKey: 'channels.entertainment', descKey: 'channels.entertainmentDesc' };
                case 'Music':
                  return { titleKey: 'channels.music', descKey: 'channels.musicDesc' };
                case 'International':
                  return { titleKey: 'channels.international', descKey: 'channels.internationalDesc' };
                case 'Gaming':
                  return { titleKey: 'channels.gaming', descKey: 'channels.gamingDesc' };
                default:
                  return { titleKey: 'channels.title2', descKey: 'channels.description' };
              }
            };
            const { titleKey, descKey } = keyMap(category.title);
            return (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-red-500/50 transition-all duration-300 group cursor-pointer overflow-hidden">
                <div className="relative">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                  {/* Icon */}
                  <div className={`absolute top-4 right-4 ${category.color} p-3 rounded-full`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>

                  {/* Removed hover play overlay */}
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl text-white">{t(titleKey)}</h3>
                    <Badge variant="secondary" className="bg-red-600/20 text-red-400 border-red-500/30">
                      {category.channels} {t('channels.totalChannels').toLowerCase()}
                    </Badge>
                  </div>
                  <p className="text-gray-400 mb-4">{t(descKey)}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-500">{t('channels.addFavorites')}</span>
                    </div>
                    {/* Removed Watch Now label */}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-black/50 rounded-2xl border border-gray-800">
          <div className="text-center">
            <div className="text-3xl text-red-500 mb-2">10,000+</div>
            <div className="text-gray-400">Total Channels</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-red-500 mb-2">4K</div>
            <div className="text-gray-400">Ultra HD Quality</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-red-500 mb-2">24/7</div>
            <div className="text-gray-400">Live Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-red-500 mb-2">50+</div>
            <div className="text-gray-400">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
}
